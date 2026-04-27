# Blood Bank Management System

A modern, visually appealing web-based blood bank management system built with Node.js, Express, and MySQL. Features authentication, role-based access control, and a responsive UI.

## Features

- **User Authentication**: Secure login system with session management
- **User Registration**: Create new accounts with password validation
- **Role-Based Access**: Admin and user roles with different permissions
- **Donor Management**: Add, view, and manage blood donor information (Admin only for deletions)
- **Blood Inventory**: Track and manage available blood types and quantities (Admin only for modifications)
- **Donation Requests**: Create and manage blood donation requests
- **Dashboard**: Real-time statistics and overview
- **Modern UI**: Beautiful, responsive design with gradients and animations
- **RESTful API**: Express.js backend with MySQL database

## Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://www.mysql.com/downloads/)
- **MySQL Workbench** (optional but recommended for database management)

## Project Setup

### Step 1: Clone/Extract the Project

Extract or clone the project files to your desired location.

### Step 2: Install Dependencies

Navigate to the project directory and install required npm packages:

```bash
npm install
```

This will install:
- **Express.js** - Web framework
- **mysql2** - MySQL database driver
- **express-session** - Session management for authentication

### Step 3: Setup MySQL Database

1. Open **MySQL Workbench** or MySQL command line
2. Create a new database named `blood_bank`:
   ```sql
   CREATE DATABASE blood_bank;
   USE blood_bank;
   ```
3. Create the required tables by running the SQL schema:
   ```bash
   mysql -u root -p blood_bank < db/schema.sql
   ```
   (Enter your MySQL password when prompted)

   This will create the tables and insert a default admin user.

### Step 4: Configure Database Connection

Open `server.js` and update the MySQL connection settings if needed:

```javascript
const db = mysql.createConnection({
  host: 'localhost',      // Your MySQL host
  user: 'root',           // Your MySQL username
  password: 'YOUR_PASSWORD', // Your MySQL password
  database: 'blood_bank'  // Database name
});
```

## Running the Server

Start the application:

```bash
npm start
```

The server will start on `http://localhost:3000`

You should see in the console:
```
Connected to MySQL database
Server running on port 3000
```

## Accessing the Application

Open your web browser and navigate to:

```
http://localhost:3000
```

You will be redirected to the login page. Use the following credentials:

- **Username**: admin
- **Password**: admin123

### Available Pages

- **Login** (`/login`) - User authentication
- **Register** (`/register`) - Create new user account
- **Dashboard** (`/`) - Main dashboard with statistics
- **Donors** (`/donors`) - Manage blood donors
- **Inventory** (`/inventory`) - View and manage blood inventory
- **Requests** (`/requests`) - Manage donation requests

## User Roles

- **Admin**: Full access to all features including adding, editing, and deleting records
- **User**: Can view records and create requests, but cannot modify or delete existing data

## Registration & Security

### Registration Requirements
- **Username**: Minimum 3 characters, must be unique
- **Password**: Minimum 6 characters
- **Confirm Password**: Must match the password field

### Validation Rules
- Passwords are validated on both frontend and backend
- Duplicate usernames are not allowed
- All users are created with the 'user' role by default
- Only admins can manage system-wide operations

**Default Admin Account:**
- Username: `admin`
- Password: `admin123`

## API Endpoints

### Authentication & User Management
- `GET /login` - Display login page
- `POST /login` - User login (requires username and password)
- `GET /register` - Display registration page
- `POST /register` - Create new user account (requires username, password, confirmPassword)
- `POST /logout` - User logout (requires authentication)
- `GET /api/user` - Get current user information (requires authentication)

**Request/Response Examples:**

**Register:**
```json
POST /register
{
  "username": "john_doe",
  "password": "password123",
  "confirmPassword": "password123"
}

Response (Success):
{
  "success": true,
  "message": "Registration successful! Please log in."
}

Response (Error):
{
  "error": "Username already exists"
}
```

**Login:**
```json
POST /login
{
  "username": "john_doe",
  "password": "password123"
}

Response (Success):
{
  "success": true,
  "role": "user"
}

Response (Error):
{
  "error": "Invalid credentials"
}
```

**Get User Info:**
```json
GET /api/user
Headers: Cookie: connect.sid=<session_id>

Response:
{
  "id": 2,
  "username": "john_doe",
  "role": "user",
  "created_at": "2026-04-27T10:30:00.000Z"
}
```

### Donors
- `GET /api/donors` - Get all donors
- `POST /api/donors` - Add new donor
- `DELETE /api/donors/:id` - Delete a donor (Admin only)

### Blood Inventory
- `GET /api/inventory` - Get all inventory records
- `POST /api/inventory` - Add inventory (Admin only)
- `PUT /api/inventory/:id` - Update inventory (Admin only)
- `DELETE /api/inventory/:id` - Delete an inventory record (Admin only)

### Donation Requests
- `GET /api/requests` - Get all donation requests
- `POST /api/requests` - Create new request
- `PUT /api/requests/:id` - Update request status (Admin only)
- `DELETE /api/requests/:id` - Delete a request (Admin only)

## Stopping the Server

To stop the server, press `Ctrl + C` in the terminal where it's running.

To force terminate any running Node processes:

```bash
taskkill /IM node.exe /F
```

## Troubleshooting

### Issue: Cannot connect to MySQL
- Ensure MySQL is running
- Verify credentials in `server.js`
- Check that the `blood_bank` database exists

### Issue: Port 3000 is already in use
- Kill all Node processes: `taskkill /IM node.exe /F`
- Or modify the port in `server.js`

### Issue: Dependencies not installed
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## Project Structure

```
Project/
├── server.js                 # Express server configuration
├── package.json              # Project dependencies
├── README.md                 # This file
├── db/
│   └── schema.sql           # Database schema
└── public/
    ├── index.html           # Home page
    ├── donors.html          # Donors management page
    ├── inventory.html       # Blood inventory page
    ├── requests.html        # Donation requests page
    ├── donors.js            # Donors page logic
    ├── inventory.js         # Inventory page logic
    ├── requests.js          # Requests page logic
    ├── script.js            # Common functions
    └── styles.css           # Styling
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **API**: RESTful API

## Notes

- Ensure MySQL credentials match your system configuration
- The database connection settings should be updated with your actual credentials
- This project is designed for educational purposes

## Support

For issues or questions, please check the troubleshooting section or verify that all prerequisites are properly installed and configured.