# Setup Guide for IvyPraise Sneakers Backend

## Prerequisites

Before running the backend, you need to install Node.js and npm.

### Step 1: Install Node.js

1. **Download Node.js:**
   - Go to [https://nodejs.org/](https://nodejs.org/)
   - Download the LTS (Long Term Support) version
   - Choose the Windows installer (.msi file)

2. **Install Node.js:**
   - Run the downloaded .msi file
   - Follow the installation wizard
   - Make sure to check "Add to PATH" during installation
   - Complete the installation

3. **Verify Installation:**
   - Open a new Command Prompt or PowerShell
   - Run: `node --version`
   - Run: `npm --version`
   - Both commands should return version numbers

### Step 2: Install Backend Dependencies

Once Node.js is installed:

1. **Open Command Prompt/PowerShell** in your project directory
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server:**
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

### Step 3: Test the Backend

1. **Check if server is running:**
   - Open your browser
   - Go to: `http://localhost:3000/api/health`
   - You should see: `{"status":"OK","message":"IvyPraise Sneakers Backend is running"}`

2. **Test API endpoints:**
   - Products: `http://localhost:3000/api/products`
   - Health check: `http://localhost:3000/api/health`

### Step 4: Run the Frontend

1. **Serve the frontend:**
   - Right-click on `index.html`
   - Select "Open with Live Server" (if you have the VS Code extension)
   
   OR
   
   - Use Python: `python -m http.server 5500`
   - Use Node.js: `npx serve -s . -l 5500`

2. **Access the website:**
   - Main site: `http://localhost:5500`
   - Login page: `http://localhost:5500/login.html`

## Troubleshooting

### Node.js not found
- Make sure Node.js is installed correctly
- Restart your terminal/command prompt
- Check if Node.js is in your PATH

### Port already in use
- Change the port in `server.js` (line 12)
- Or kill the process using the port

### CORS errors
- Make sure the frontend is running on the correct port
- Check the CORS configuration in `server.js`

## API Testing

You can test the API using:

1. **Browser:** Visit the endpoints directly
2. **Postman:** Import the endpoints
3. **curl:** Use command line tools
4. **Frontend:** The website is already integrated

## Default Login Credentials

- **Username:** admin
- **Password:** password

## Features Available

✅ **Authentication**
- User registration and login
- JWT token-based authentication
- Password hashing

✅ **Products**
- Get all products
- Filter by category
- Search products
- Product details

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Apply discount codes
- Checkout process

✅ **Newsletter**
- Email subscription
- Unsubscribe functionality
- Admin management

✅ **Security**
- Rate limiting
- Input validation
- CORS protection
- Helmet security headers

## Next Steps

1. **Database Integration:** Replace in-memory storage with a real database
2. **Email Service:** Integrate with SendGrid or Mailgun
3. **Payment Processing:** Add Stripe or PayPal integration
4. **File Upload:** Add image upload functionality
5. **Admin Panel:** Create a full admin dashboard

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure ports are not in use
4. Check the README.md for detailed documentation
