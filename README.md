# 🇮🇳 IndiaXplore

A web application for exploring India's states and union territories with information about culture, cuisine, festivals, history, and geography.

## Setup Instructions

### Prerequisites
- XAMPP/WAMP/LAMP (or any local server with PHP and MySQL)
- Modern web browser

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/KrrishVardhan/IndiaXplore.git
   ```

2. **Move to server directory**
   - Place the project folder in your XAMPP `htdocs` directory
   - Example: `C:\xampp\htdocs\IndiaXplore` (Windows) or `/Applications/XAMPP/xamppfiles/htdocs/IndiaXplore` (Mac)

3. **Start your server**
   - Open XAMPP Control Panel
   - Start Apache and MySQL services

4. **Import the database**
   - Open phpMyAdmin (`http://localhost/phpmyadmin`)
   - Create a new database named `India`
   - Import the provided SQL file

5. **Configure database connection**
   - Open `fetching.php`
   - Update database credentials if needed:
     ```php
     $servername = "localhost";
     $username = "root";
     $password = "";
     $dbname = "india";
     ```

6. **Run the application**
   - Open your browser and navigate to `http://localhost/IndiaXplore`
   - Start exploring!

---

Built with HTML, CSS, JavaScript, PHP, and MySQL
