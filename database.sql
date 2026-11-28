
CREATE DATABASE IF NOT EXISTS servesync_db;

USE servesync_db;

-- 1. USERS
CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    Role ENUM('customer', 'admin') DEFAULT 'customer',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. CATEGORIES
CREATE TABLE Categories (
    CategoryID INT AUTO_INCREMENT PRIMARY KEY,
    CategoryName VARCHAR(100) NOT NULL,
    Description TEXT
);

-- 3. MENU ITEMS
CREATE TABLE MenuItems (
    MenuItemID INT AUTO_INCREMENT PRIMARY KEY,
    CategoryID INT NOT NULL,
    ItemName VARCHAR(150) NOT NULL,
    Description TEXT,
    Price DECIMAL(10,2) NOT NULL,
    IsAvailable BOOLEAN DEFAULT TRUE,

    CONSTRAINT fk_menu_category
    FOREIGN KEY (CategoryID)
    REFERENCES Categories(CategoryID)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

-- 4. ORDERS
CREATE TABLE Orders (
    OrderID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    OrderDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    OrderStatus ENUM(
        'pending',
        'preparing',
        'ready',
        'completed',
        'cancelled'
    ) DEFAULT 'pending',
    TotalAmount DECIMAL(10,2) NOT NULL DEFAULT 0.00,

    CONSTRAINT fk_order_user
    FOREIGN KEY (UserID)
    REFERENCES Users(UserID)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

-- 5. ORDER ITEMS
CREATE TABLE OrderItems (
    OrderItemID INT AUTO_INCREMENT PRIMARY KEY,
    OrderID INT NOT NULL,
    MenuItemID INT NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(10,2) NOT NULL,
    Subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_orderitem_order
    FOREIGN KEY (OrderID)
    REFERENCES Orders(OrderID)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

    CONSTRAINT fk_orderitem_menu
    FOREIGN KEY (MenuItemID)
    REFERENCES MenuItems(MenuItemID)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

-- 6. PAYMENTS
CREATE TABLE Payments (
    PaymentID INT AUTO_INCREMENT PRIMARY KEY,
    OrderID INT NOT NULL UNIQUE,
    PaymentMethod ENUM('cash', 'card', 'e-wallet') NOT NULL,
    PaymentStatus ENUM(
        'pending',
        'paid',
        'failed',
        'refunded'
    ) DEFAULT 'pending',
    Amount DECIMAL(10,2) NOT NULL,
    PaidAt TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT fk_payment_order
    FOREIGN KEY (OrderID)
    REFERENCES Orders(OrderID)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);
