# Blood Bank Management System

A simple web-based blood bank management system built with Node.js and MySQL for managing blood donors, inventory, and donation requests.

## Features

- **Donor Management**: Add, view, update, and delete blood donor information
- **Blood Inventory**: Track available blood types and quantities
- **Donation Requests**: Manage blood donation requests
- **RESTful API**: Express.js backend with MySQL database
- **Responsive UI**: Clean and intuitive web interface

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

### Available Pages

- **Home** (`/`) - Main dashboard
- **Donors** (`/donors.html`) - Manage blood donors
- **Inventory** (`/inventory.html`) - View blood inventory
- **Requests** (`/requests.html`) - Manage donation requests

## API Endpoints

### Donors
- `GET /api/donors` - Get all donors
- `DELETE /api/donors/:id` - Delete a donor

### Blood Inventory
- `GET /api/inventory` - Get all inventory records
- `DELETE /api/inventory/:id` - Delete an inventory record

### Donation Requests
- `GET /api/requests` - Get all donation requests
- `DELETE /api/requests/:id` - Delete a request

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