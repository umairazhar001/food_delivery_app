# Istakbal Food Delivery Website - Setup Instructions

## Overview
Istakbal is a premium food delivery website built with React, TypeScript, Tailwind CSS, and Supabase backend. This guide will help you set up and run the complete application with full backend functionality.

## Prerequisites
- Node.js 16+ installed
- A modern web browser
- Internet connection for Supabase services

## Features
✅ **Frontend Features:**
- Premium UI/UX with orange/red gradient theme
- Responsive design for all devices
- Navigation: Home, Restaurants, Menu, Map, About Us, Contact Us
- User authentication (Login/Signup)
- Restaurant browsing and searching
- Menu exploration with filters
- Interactive map view
- Order placement system
- Real-time order tracking

✅ **Backend Features:**
- Supabase database integration
- User authentication & management
- Restaurant data management
- Menu items with categories
- Order processing system
- Real-time data updates

## How to Run the Application

### 1. Start the Development Server
The application is already configured and ready to run. Simply use the built-in development environment.

### 2. Initialize Sample Data
When you first run the application, you need to initialize the sample data:

1. **Open the application in your browser**
2. **Open browser developer tools (F12)**
3. **Go to Console tab**
4. **Run this command to initialize sample restaurant and menu data:**

```javascript
fetch('https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-0ae3300e/init-data', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ANON_KEY'
  }
}).then(r => r.json()).then(console.log);
```

*Note: The actual PROJECT_ID and ANON_KEY will be automatically configured in the application.*

### 3. Test the Application

#### User Authentication:
1. Click "Login / Sign Up" in the navigation
2. Create a new account with any email/password
3. Login with your credentials

#### Browse Restaurants:
1. Navigate to "Restaurants" page
2. Search and filter restaurants by cuisine
3. View restaurant details and menus

#### Order Food:
1. Go to "Menu" page or click "View Menu" on any restaurant
2. Browse dishes and click "Add to Cart"
3. Fill in delivery address and place order
4. Orders are saved to your account

#### Explore Features:
- **Map Page**: View restaurant locations with interactive markers
- **About Us**: Learn about the company and team
- **Contact Us**: Submit inquiries and get support

## Backend Architecture

### Database Structure:
- **KV Store**: Flexible key-value storage for all data
- **Key Patterns**:
  - `restaurants`: Array of restaurant objects
  - `menu_{restaurantId}`: Menu items for specific restaurant
  - `orders`: Array of all orders
  - `user_orders_{userId}`: User's order history

### API Endpoints:
- `GET /restaurants` - List all restaurants
- `GET /restaurants/:id` - Get specific restaurant
- `GET /restaurants/:id/menu` - Get restaurant menu
- `POST /orders` - Create new order (requires auth)
- `GET /orders/user` - Get user's orders (requires auth)
- `POST /auth/signup` - Create new user account

### Authentication:
- Supabase Auth handles user registration and login
- JWT tokens for secure API access
- Automatic session management

## Application Structure

```
/App.tsx                 - Main application with routing
/components/
  ├── Navbar.tsx         - Navigation bar with auth
  ├── HomePage.tsx       - Landing page with hero section
  ├── RestaurantsPage.tsx - Restaurant browsing
  ├── MenuPage.tsx       - Menu exploration
  ├── MapPage.tsx        - Interactive restaurant map
  ├── AboutUs.tsx        - Company information
  ├── ContactUs.tsx      - Contact form and support
  ├── OrderModal.tsx     - Order placement interface
  ├── LoginModal.tsx     - Authentication modal
  └── Footer.tsx         - Site footer
/supabase/functions/server/
  └── index.tsx          - Backend API server
```

## Customization Options

### Styling:
- Edit color schemes in component files
- Modify gradients and themes
- Customize typography in globals.css

### Content:
- Update restaurant data in the backend initialization
- Modify menu items and categories
- Change company information in About Us

### Features:
- Add new API endpoints in `/supabase/functions/server/index.tsx`
- Create additional pages and components
- Implement payment integration
- Add real-time notifications

## Production Considerations

⚠️ **Important Notes for Production:**
1. This is a prototype suitable for development and testing
2. For production use, implement proper payment processing
3. Add data validation and security measures
4. Set up proper database schemas instead of KV store
5. Implement proper error handling and logging
6. Add rate limiting and API security
7. Use real map services (Google Maps, Mapbox)
8. Implement proper image storage and optimization

## Support

For questions or issues:
1. Check the browser console for error messages
2. Verify Supabase connection in network tab
3. Ensure sample data is properly initialized
4. Contact support through the Contact Us page

## Next Steps

Once you have the basic application running, you can:
- **Add Payment Integration**: Stripe, PayPal, or other payment processors
- **Implement Real Maps**: Google Maps API or Mapbox integration
- **Add Push Notifications**: Real-time order updates
- **Mobile App**: React Native version
- **Admin Dashboard**: Restaurant management interface
- **Analytics**: Order tracking and business insights

Enjoy building your food delivery empire with Istakbal! 🚀🍕