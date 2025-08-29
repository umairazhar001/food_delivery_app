import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2.39.0';
import * as kv from './kv_store.tsx';

const app = new Hono();

// CORS and logging middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['*'],
}));
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Helper function to verify user authentication
async function authenticateUser(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    return null;
  }
  
  return user;
}

// Search dishes
app.get('/make-server-0ae3300e/search', async (c) => {
  try {
    const query = c.req.query('q')?.toLowerCase() || '';
    
    if (!query.trim()) {
      return c.json({ dishes: [] });
    }

    // Get all menu items from all restaurants
    const restaurantIds = ['rest_1', 'rest_2', 'rest_3', 'rest_4'];
    const allDishes = [];

    for (const restaurantId of restaurantIds) {
      const menuItems = await kv.get(`menu_${restaurantId}`) || [];
      const dishesWithRestaurant = menuItems.map((item: any) => ({
        ...item,
        restaurantId,
        restaurantName: getRestaurantName(restaurantId)
      }));
      allDishes.push(...dishesWithRestaurant);
    }

    // Filter dishes by search query
    const filteredDishes = allDishes.filter((dish: any) =>
      dish.name.toLowerCase().includes(query) ||
      dish.description?.toLowerCase().includes(query) ||
      dish.category.toLowerCase().includes(query)
    );

    return c.json({ dishes: filteredDishes, query });
  } catch (error) {
    console.log('Error searching dishes:', error);
    return c.json({ error: 'Failed to search dishes' }, 500);
  }
});

// Get all restaurants
app.get('/make-server-0ae3300e/restaurants', async (c) => {
  try {
    const restaurants = await kv.get('restaurants') || [];
    return c.json({ restaurants });
  } catch (error) {
    console.log('Error fetching restaurants:', error);
    return c.json({ error: 'Failed to fetch restaurants' }, 500);
  }
});

// Get restaurant by ID
app.get('/make-server-0ae3300e/restaurants/:id', async (c) => {
  try {
    const restaurantId = c.req.param('id');
    const restaurants = await kv.get('restaurants') || [];
    const restaurant = restaurants.find((r: any) => r.id === restaurantId);
    
    if (!restaurant) {
      return c.json({ error: 'Restaurant not found' }, 404);
    }
    
    return c.json({ restaurant });
  } catch (error) {
    console.log('Error fetching restaurant:', error);
    return c.json({ error: 'Failed to fetch restaurant' }, 500);
  }
});

// Get menu items for a restaurant
app.get('/make-server-0ae3300e/restaurants/:id/menu', async (c) => {
  try {
    const restaurantId = c.req.param('id');
    const menuItems = await kv.get(`menu_${restaurantId}`) || [];
    return c.json({ menuItems });
  } catch (error) {
    console.log('Error fetching menu items:', error);
    return c.json({ error: 'Failed to fetch menu items' }, 500);
  }
});

// Cart Management
app.get('/make-server-0ae3300e/cart/:userId', async (c) => {
  try {
    const userId = c.req.param('userId');
    
    // Verify user authentication for cart access
    const user = await authenticateUser(c.req.raw);
    if (!user || user.id !== userId) {
      return c.json({ error: 'Unauthorized - Cannot access cart' }, 401);
    }

    const cart = await kv.get(`cart_${userId}`) || { items: [], total: 0 };
    return c.json({ cart });
  } catch (error) {
    console.log('Error fetching cart:', error);
    return c.json({ error: 'Failed to fetch cart' }, 500);
  }
});

app.post('/make-server-0ae3300e/cart/:userId/add', async (c) => {
  try {
    const userId = c.req.param('userId');
    const { item, quantity = 1 } = await c.req.json();
    
    // Verify user authentication for cart modification
    const user = await authenticateUser(c.req.raw);
    if (!user || user.id !== userId) {
      return c.json({ error: 'Unauthorized - Cannot modify cart' }, 401);
    }

    const cart = await kv.get(`cart_${userId}`) || { items: [], total: 0 };
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex((cartItem: any) => cartItem.id === item.id);
    
    if (existingItemIndex >= 0) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({ ...item, quantity });
    }
    
    // Recalculate total
    cart.total = cart.items.reduce((sum: number, cartItem: any) => 
      sum + (cartItem.price * cartItem.quantity), 0
    );
    
    await kv.set(`cart_${userId}`, cart);
    
    return c.json({ cart, message: 'Item added to cart successfully!' });
  } catch (error) {
    console.log('Error adding to cart:', error);
    return c.json({ error: 'Failed to add item to cart' }, 500);
  }
});

app.put('/make-server-0ae3300e/cart/:userId/update', async (c) => {
  try {
    const userId = c.req.param('userId');
    const { itemId, quantity } = await c.req.json();
    
    // Verify user authentication for cart modification
    const user = await authenticateUser(c.req.raw);
    if (!user || user.id !== userId) {
      return c.json({ error: 'Unauthorized - Cannot modify cart' }, 401);
    }

    const cart = await kv.get(`cart_${userId}`) || { items: [], total: 0 };
    
    if (quantity <= 0) {
      // Remove item
      cart.items = cart.items.filter((item: any) => item.id !== itemId);
    } else {
      // Update quantity
      const itemIndex = cart.items.findIndex((item: any) => item.id === itemId);
      if (itemIndex >= 0) {
        cart.items[itemIndex].quantity = quantity;
      }
    }
    
    // Recalculate total
    cart.total = cart.items.reduce((sum: number, cartItem: any) => 
      sum + (cartItem.price * cartItem.quantity), 0
    );
    
    await kv.set(`cart_${userId}`, cart);
    
    return c.json({ cart });
  } catch (error) {
    console.log('Error updating cart:', error);
    return c.json({ error: 'Failed to update cart' }, 500);
  }
});

app.delete('/make-server-0ae3300e/cart/:userId/clear', async (c) => {
  try {
    const userId = c.req.param('userId');
    
    // Verify user authentication for cart clearing
    const user = await authenticateUser(c.req.raw);
    if (!user || user.id !== userId) {
      return c.json({ error: 'Unauthorized - Cannot clear cart' }, 401);
    }

    await kv.set(`cart_${userId}`, { items: [], total: 0 });
    return c.json({ message: 'Cart cleared successfully!' });
  } catch (error) {
    console.log('Error clearing cart:', error);
    return c.json({ error: 'Failed to clear cart' }, 500);
  }
});

// Create new order (requires authentication)
app.post('/make-server-0ae3300e/orders', async (c) => {
  try {
    const user = await authenticateUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized - Please login first' }, 401);
    }

    const orderData = await c.req.json();
    const orderId = `order_${Date.now()}_${user.id}`;
    
    const order = {
      id: orderId,
      userId: user.id,
      userEmail: user.email,
      items: orderData.items,
      restaurantId: orderData.restaurantId,
      totalAmount: orderData.totalAmount,
      deliveryAddress: orderData.deliveryAddress,
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutes from now
    };

    // Save order
    const orders = await kv.get('orders') || [];
    orders.push(order);
    await kv.set('orders', orders);

    // Save user's order history
    const userOrders = await kv.get(`user_orders_${user.id}`) || [];
    userOrders.push(orderId);
    await kv.set(`user_orders_${user.id}`, userOrders);

    // Clear user's cart after successful order
    await kv.set(`cart_${user.id}`, { items: [], total: 0 });

    console.log('Order created successfully:', orderId);
    return c.json({ order, message: 'Order placed successfully!' });
  } catch (error) {
    console.log('Error creating order:', error);
    return c.json({ error: 'Failed to create order' }, 500);
  }
});

// Get user's orders (requires authentication)
app.get('/make-server-0ae3300e/orders/user', async (c) => {
  try {
    const user = await authenticateUser(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized - Please login first' }, 401);
    }

    const userOrderIds = await kv.get(`user_orders_${user.id}`) || [];
    const allOrders = await kv.get('orders') || [];
    
    const userOrders = allOrders.filter((order: any) => 
      userOrderIds.includes(order.id)
    );

    return c.json({ orders: userOrders });
  } catch (error) {
    console.log('Error fetching user orders:', error);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

// User signup
app.post('/make-server-0ae3300e/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ 
      user: data.user,
      message: 'Account created successfully! You can now login.' 
    });
  } catch (error) {
    console.log('Error during signup:', error);
    return c.json({ error: 'Failed to create account' }, 500);
  }
});

// Helper function to get restaurant name
function getRestaurantName(restaurantId: string): string {
  const restaurantNames = {
    'rest_1': 'Spice Palace',
    'rest_2': 'Pasta Corner',
    'rest_3': 'Burger Hub',
    'rest_4': 'Snack Street'
  };
  return restaurantNames[restaurantId] || 'Unknown Restaurant';
}

// Initialize sample data with extensive menu including snacks
app.post('/make-server-0ae3300e/init-data', async (c) => {
  try {
    // Sample restaurants data
    const restaurants = [
      {
        id: 'rest_1',
        name: 'Spice Palace',
        cuisine: 'Indian',
        rating: 4.8,
        deliveryTime: '25-30 min',
        image: 'indian restaurant food',
        address: '123 Curry Street, Food District',
        phone: '+1234567890'
      },
      {
        id: 'rest_2',
        name: 'Pasta Corner',
        cuisine: 'Italian',
        rating: 4.6,
        deliveryTime: '20-25 min',
        image: 'italian restaurant pasta',
        address: '456 Pizza Avenue, Little Italy',
        phone: '+1234567891'
      },
      {
        id: 'rest_3',
        name: 'Burger Hub',
        cuisine: 'American',
        rating: 4.7,
        deliveryTime: '15-20 min',
        image: 'burger restaurant american',
        address: '789 Burger Lane, Downtown',
        phone: '+1234567892'
      },
      {
        id: 'rest_4',
        name: 'Snack Street',
        cuisine: 'Street Food',
        rating: 4.5,
        deliveryTime: '10-15 min',
        image: 'indian street food snacks',
        address: '321 Snack Avenue, Food Court',
        phone: '+1234567893'
      }
    ];

    // Extensive Indian menu for Spice Palace
    const indianDishes = [
      // Main Course - Chicken
      { id: 'dish_1', name: 'Butter Chicken', description: 'Tender chicken in rich tomato and butter curry', price: 320, category: 'Main Course', isVegetarian: false, rating: 4.9, image: 'butter chicken indian' },
      { id: 'dish_2', name: 'Chicken Tikka Masala', description: 'Grilled chicken tikka in creamy tomato curry', price: 340, category: 'Main Course', isVegetarian: false, rating: 4.8, image: 'chicken tikka masala' },
      { id: 'dish_3', name: 'Chicken Biryani', description: 'Aromatic basmati rice with tender chicken and spices', price: 299, category: 'Main Course', isVegetarian: false, rating: 4.9, image: 'chicken biryani' },
      { id: 'dish_4', name: 'Chicken Korma', description: 'Mild chicken curry with yogurt and nuts', price: 310, category: 'Main Course', isVegetarian: false, rating: 4.7, image: 'chicken korma' },
      { id: 'dish_5', name: 'Chicken Vindaloo', description: 'Spicy Goan chicken curry with potatoes', price: 330, category: 'Main Course', isVegetarian: false, rating: 4.6, image: 'chicken vindaloo' },
      { id: 'dish_6', name: 'Tandoori Chicken', description: 'Marinated chicken grilled in tandoor oven', price: 350, category: 'Main Course', isVegetarian: false, rating: 4.8, image: 'tandoori chicken' },

      // Vegetarian Main Course
      { id: 'dish_11', name: 'Paneer Butter Masala', description: 'Soft paneer cubes in rich tomato gravy', price: 249, category: 'Main Course', isVegetarian: true, rating: 4.7, image: 'paneer butter masala' },
      { id: 'dish_12', name: 'Palak Paneer', description: 'Paneer in creamy spinach curry', price: 239, category: 'Main Course', isVegetarian: true, rating: 4.6, image: 'palak paneer' },
      { id: 'dish_13', name: 'Dal Makhani', description: 'Creamy black lentils slow-cooked with butter', price: 199, category: 'Main Course', isVegetarian: true, rating: 4.9, image: 'dal makhani' },
      { id: 'dish_14', name: 'Chana Masala', description: 'Spicy chickpea curry with onions and tomatoes', price: 179, category: 'Main Course', isVegetarian: true, rating: 4.5, image: 'chana masala' },

      // Bread
      { id: 'dish_21', name: 'Butter Naan', description: 'Soft leavened bread with butter', price: 49, category: 'Bread', isVegetarian: true, rating: 4.7, image: 'butter naan' },
      { id: 'dish_22', name: 'Garlic Naan', description: 'Naan bread with fresh garlic', price: 59, category: 'Bread', isVegetarian: true, rating: 4.8, image: 'garlic naan' },
      { id: 'dish_23', name: 'Cheese Naan', description: 'Naan stuffed with cheese', price: 79, category: 'Bread', isVegetarian: true, rating: 4.6, image: 'cheese naan' },
      { id: 'dish_24', name: 'Roti', description: 'Whole wheat flatbread', price: 29, category: 'Bread', isVegetarian: true, rating: 4.4, image: 'roti chapati' },

      // Rice
      { id: 'dish_18', name: 'Vegetable Biryani', description: 'Fragrant rice with mixed vegetables and spices', price: 219, category: 'Rice', isVegetarian: true, rating: 4.6, image: 'vegetable biryani' },
      { id: 'dish_19', name: 'Jeera Rice', description: 'Basmati rice with cumin seeds', price: 149, category: 'Rice', isVegetarian: true, rating: 4.3, image: 'jeera rice' },

      // Desserts
      { id: 'dish_31', name: 'Gulab Jamun', description: 'Sweet milk dumplings in sugar syrup', price: 79, category: 'Desserts', isVegetarian: true, rating: 4.8, image: 'gulab jamun' },
      { id: 'dish_32', name: 'Kheer', description: 'Rice pudding with nuts and cardamom', price: 89, category: 'Desserts', isVegetarian: true, rating: 4.7, image: 'kheer rice pudding' }
    ];

    // Street Food & Snacks for Snack Street
    const snackDishes = [
      // Chaat & Street Food
      { id: 'snack_1', name: 'Pani Puri', description: 'Crispy shells with spiced water and fillings', price: 45, category: 'Snacks', isVegetarian: true, rating: 4.8, image: 'pani puri golgappa' },
      { id: 'snack_2', name: 'Bhel Puri', description: 'Puffed rice mixed with chutneys and vegetables', price: 39, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'bhel puri' },
      { id: 'snack_3', name: 'Aloo Tikki Chaat', description: 'Spiced potato patties with chutneys', price: 55, category: 'Snacks', isVegetarian: true, rating: 4.7, image: 'aloo tikki chaat' },
      { id: 'snack_4', name: 'Dahi Puri', description: 'Crispy puris filled with yogurt and chutneys', price: 49, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'dahi puri' },
      { id: 'snack_5', name: 'Sev Puri', description: 'Crispy base topped with vegetables and sev', price: 42, category: 'Snacks', isVegetarian: true, rating: 4.4, image: 'sev puri' },
      { id: 'snack_6', name: 'Papdi Chaat', description: 'Crispy wafers with yogurt and chutneys', price: 47, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'papdi chaat' },
      { id: 'snack_7', name: 'Raj Kachori', description: 'Large puri filled with multiple chutneys', price: 65, category: 'Snacks', isVegetarian: true, rating: 4.8, image: 'raj kachori' },

      // Fried Snacks
      { id: 'snack_8', name: 'Samosa', description: 'Crispy pastry with spiced potato filling', price: 25, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'samosa indian' },
      { id: 'snack_9', name: 'Kachori', description: 'Spicy lentil-filled fried bread', price: 30, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'kachori' },
      { id: 'snack_10', name: 'Pakora', description: 'Deep-fried vegetable fritters', price: 35, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'pakora fritters' },
      { id: 'snack_11', name: 'Bread Pakora', description: 'Bread slices dipped in gram flour and fried', price: 40, category: 'Snacks', isVegetarian: true, rating: 4.4, image: 'bread pakora' },
      { id: 'snack_12', name: 'Paneer Pakora', description: 'Paneer cubes in crispy gram flour coating', price: 85, category: 'Snacks', isVegetarian: true, rating: 4.7, image: 'paneer pakora' },

      // Sandwiches & Rolls
      { id: 'snack_13', name: 'Vada Pav', description: 'Spiced potato dumpling in bread bun', price: 35, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'vada pav' },
      { id: 'snack_14', name: 'Pav Bhaji', description: 'Spiced vegetable curry with bread rolls', price: 89, category: 'Snacks', isVegetarian: true, rating: 4.8, image: 'pav bhaji' },
      { id: 'snack_15', name: 'Dabeli', description: 'Spiced potato filling in pav with chutneys', price: 32, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'dabeli' },
      { id: 'snack_16', name: 'Frankie Roll', description: 'Spiced vegetables wrapped in roti', price: 79, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'frankie roll' },
      { id: 'snack_17', name: 'Club Sandwich', description: 'Multi-layered sandwich with vegetables', price: 125, category: 'Snacks', isVegetarian: true, rating: 4.4, image: 'club sandwich' },

      // South Indian Snacks
      { id: 'snack_18', name: 'Masala Dosa', description: 'Crispy crepe with spiced potato filling', price: 95, category: 'Snacks', isVegetarian: true, rating: 4.8, image: 'masala dosa' },
      { id: 'snack_19', name: 'Idli Sambhar', description: 'Steamed rice cakes with lentil curry', price: 65, category: 'Snacks', isVegetarian: true, rating: 4.7, image: 'idli sambhar' },
      { id: 'snack_20', name: 'Medu Vada', description: 'Crispy lentil donuts with chutney', price: 55, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'medu vada' },
      { id: 'snack_21', name: 'Uttapam', description: 'Thick pancake with vegetable toppings', price: 85, category: 'Snacks', isVegetarian: true, rating: 4.6, image: 'uttapam' },

      // Beverages
      { id: 'snack_22', name: 'Masala Chai', description: 'Spiced tea with milk', price: 25, category: 'Beverages', isVegetarian: true, rating: 4.8, image: 'masala chai tea' },
      { id: 'snack_23', name: 'Fresh Lime Soda', description: 'Refreshing lime drink with soda', price: 35, category: 'Beverages', isVegetarian: true, rating: 4.4, image: 'lime soda drink' },
      { id: 'snack_24', name: 'Lassi', description: 'Traditional yogurt drink', price: 45, category: 'Beverages', isVegetarian: true, rating: 4.6, image: 'sweet lassi' },
      { id: 'snack_25', name: 'Sugarcane Juice', description: 'Fresh sugarcane juice', price: 40, category: 'Beverages', isVegetarian: true, rating: 4.5, image: 'sugarcane juice' },

      // Modern Snacks
      { id: 'snack_26', name: 'French Fries', description: 'Crispy golden potato fries', price: 65, category: 'Snacks', isVegetarian: true, rating: 4.4, image: 'french fries' },
      { id: 'snack_27', name: 'Potato Wedges', description: 'Seasoned potato wedges with dip', price: 75, category: 'Snacks', isVegetarian: true, rating: 4.5, image: 'potato wedges' },
      { id: 'snack_28', name: 'Nachos', description: 'Corn chips with cheese and salsa', price: 95, category: 'Snacks', isVegetarian: true, rating: 4.3, image: 'nachos cheese' },
      { id: 'snack_29', name: 'Chicken Popcorn', description: 'Bite-sized crispy chicken pieces', price: 145, category: 'Snacks', isVegetarian: false, rating: 4.6, image: 'chicken popcorn' },
      { id: 'snack_30', name: 'Fish Fingers', description: 'Crispy fish strips with tartar sauce', price: 165, category: 'Snacks', isVegetarian: false, rating: 4.5, image: 'fish fingers' }
    ];

    // Italian dishes for Pasta Corner
    const italianDishes = [
      { id: 'dish_39', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and basil', price: 399, category: 'Pizza', isVegetarian: true, rating: 4.8, image: 'margherita pizza' },
      { id: 'dish_40', name: 'Spaghetti Carbonara', description: 'Creamy pasta with bacon and parmesan', price: 349, category: 'Pasta', isVegetarian: false, rating: 4.6, image: 'spaghetti carbonara' },
      { id: 'dish_41', name: 'Pepperoni Pizza', description: 'Pizza with pepperoni and mozzarella', price: 449, category: 'Pizza', isVegetarian: false, rating: 4.7, image: 'pepperoni pizza' },
      { id: 'dish_42', name: 'Penne Arrabbiata', description: 'Spicy tomato pasta with chili', price: 289, category: 'Pasta', isVegetarian: true, rating: 4.5, image: 'penne arrabbiata' },
      { id: 'dish_43', name: 'Four Cheese Pizza', description: 'Pizza with mozzarella, cheddar, parmesan and blue cheese', price: 429, category: 'Pizza', isVegetarian: true, rating: 4.6, image: 'four cheese pizza' },
      { id: 'dish_44', name: 'Fettuccine Alfredo', description: 'Creamy white sauce pasta with herbs', price: 319, category: 'Pasta', isVegetarian: true, rating: 4.7, image: 'fettuccine alfredo' }
    ];

    // American dishes for Burger Hub
    const americanDishes = [
      { id: 'dish_45', name: 'Classic Burger', description: 'Beef patty with lettuce, tomato, and special sauce', price: 249, category: 'Burgers', isVegetarian: false, rating: 4.7, image: 'classic burger' },
      { id: 'dish_46', name: 'Chicken Wings', description: 'Spicy buffalo wings with ranch sauce', price: 199, category: 'Appetizers', isVegetarian: false, rating: 4.5, image: 'buffalo chicken wings' },
      { id: 'dish_47', name: 'Cheese Burger', description: 'Beef patty with melted cheese', price: 279, category: 'Burgers', isVegetarian: false, rating: 4.6, image: 'cheese burger' },
      { id: 'dish_48', name: 'Veggie Burger', description: 'Plant-based patty with fresh vegetables', price: 229, category: 'Burgers', isVegetarian: true, rating: 4.4, image: 'veggie burger' },
      { id: 'dish_49', name: 'BBQ Burger', description: 'Beef patty with BBQ sauce and onion rings', price: 299, category: 'Burgers', isVegetarian: false, rating: 4.8, image: 'bbq burger' },
      { id: 'dish_50', name: 'Chicken Burger', description: 'Grilled chicken breast with mayo and lettuce', price: 259, category: 'Burgers', isVegetarian: false, rating: 4.5, image: 'chicken burger' }
    ];

    const menuItems = {
      menu_rest_1: indianDishes,
      menu_rest_2: italianDishes,
      menu_rest_3: americanDishes,
      menu_rest_4: snackDishes
    };

    await kv.set('restaurants', restaurants);
    
    for (const [key, items] of Object.entries(menuItems)) {
      await kv.set(key, items);
    }

    console.log('Sample data with 50+ dishes including snacks initialized successfully');
    return c.json({ message: 'Sample data initialized successfully with 50+ dishes including snacks!' });
  } catch (error) {
    console.log('Error initializing data:', error);
    return c.json({ error: 'Failed to initialize data' }, 500);
  }
});

// Send contact form email
app.post('/make-server-0ae3300e/contact/send-email', async (c) => {
  try {
    const requestBody = await c.req.json();
    const { name, email, subject, message } = requestBody;
    
    // Basic validation
    if (!name || !email || !subject || !message) {
      console.log('Contact form validation failed:', { name: !!name, email: !!email, subject: !!subject, message: !!message });
      return c.json({ error: 'All fields are required', success: false }, 400);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('Contact form email validation failed:', email);
      return c.json({ error: 'Please enter a valid email address', success: false }, 400);
    }

    // Get SendGrid API key
    const sendgridApiKey = Deno.env.get('SENDGRID_API_KEY');
    if (!sendgridApiKey) {
      console.log('SendGrid API key not configured');
      return c.json({ error: 'Email service not configured', success: false }, 500);
    }

    const emailData = {
      personalizations: [{
        to: [{ email: 'guyphantom43@gmail.com' }],
        subject: `Khushamadeed Contact Form: ${subject}`
      }],
      from: { 
        email: 'noreply@khushamadeed.com', 
        name: 'Khushamadeed Contact Form' 
      },
      reply_to: { 
        email: email, 
        name: name 
      },
      content: [{
        type: 'text/plain',
        value: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
This message was sent through the Khushamadeed contact form.
Timestamp: ${new Date().toISOString()}
Reply to this email to respond directly to ${name} at ${email}
        `
      }]
    };

    try {
      // Send email via SendGrid
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sendgridApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(emailData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.log('SendGrid API error:', response.status, errorText);
        throw new Error(`SendGrid API error: ${response.status}`);
      }

      // Store the email in our database for tracking
      const contactMessages = await kv.get('contact_messages') || [];
      contactMessages.push({
        id: `msg_${Date.now()}`,
        to: 'guyphantom43@gmail.com',
        from: email,
        fromName: name,
        subject: subject,
        message: message,
        timestamp: new Date().toISOString(),
        status: 'sent'
      });
      await kv.set('contact_messages', contactMessages);

      console.log('Contact form email sent successfully via SendGrid for:', email);
      
      return c.json({ 
        success: true, 
        message: 'Your message has been sent successfully to guyphantom43@gmail.com! We will get back to you within 24 hours.',
        messageId: `msg_${Date.now()}`
      });

    } catch (emailError) {
      console.log('Error sending email via SendGrid:', emailError);
      
      // Fallback: Store message for manual processing
      const contactMessages = await kv.get('contact_messages') || [];
      contactMessages.push({
        id: `msg_${Date.now()}`,
        to: 'guyphantom43@gmail.com',
        from: email,
        fromName: name,
        subject: subject,
        message: message,
        timestamp: new Date().toISOString(),
        status: 'failed_stored_for_manual_processing'
      });
      await kv.set('contact_messages', contactMessages);

      return c.json({ 
        success: false, 
        error: 'Failed to send email via SendGrid, but your message has been stored. We will process it manually and respond within 24 hours.',
        messageId: `msg_${Date.now()}`
      }, 500);
    }

  } catch (error) {
    console.log('Error in contact form endpoint:', error);
    return c.json({ 
      success: false, 
      error: 'Internal server error while processing contact form. Please try again later.' 
    }, 500);
  }
});

// Start the server
Deno.serve(app.fetch);