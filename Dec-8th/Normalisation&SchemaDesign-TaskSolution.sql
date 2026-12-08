--1. Create the ShoppingDB database.
CREATE DATABASE ShoppingDB;
GO

    
--2. Create both tables with appropriate data types.
--create table customers
CREATE TABLE Customers(
CustomerID  INT PRIMARY KEY ,
--5. Apply NOT NULL to CustomerName and UNIQUE to Email.
CustomerName VARCHAR(100)NOT NULL,
Email VARCHAR(100) UNIQUE,
City VARCHAR(100)
);

--create orders table
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT NOT NULL,
    OrderDate DATE,
    Amount DECIMAL(10, 2),
    --4. Establish a foreign key relationship using CustomerID .
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);
--3. Define primary keys for both tables.
--primarykey for customers-CustomerID,
--primarykey for Orders-OrderId

--6. Insert the given records.
-- Insert records into Customers
INSERT INTO Customers (CustomerID, CustomerName, Email, City)
VALUES
    (1,'Kiran','kiran@example.com','Hyderabad'),
    (2,'Meera','meera@example.com','Mumbai'),
    (3, David','david@example.com','Bangalore'),
    (4,'Farhan','farhan@example.com','Delhi'),
    (5,'Kavya','kavya@example.com','Chennai');
select *from Customers;

 -- Insert records into Orders
INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES
    (101,1,'2026-12-01',15000),
    (102,2,'2026-12-02',8500),
    (103,1,'2026-12-03',22000),
    (104,3,'2026-12-04',4500),
    (105,4,'2026-12-05',12000),
    (106,2,'2026-12-06',7500);

    --7. Display all customers and orders.
select *from Customers;
select * from Orders;

--8. Update CustomerID 2's city to Hyderabad.

Update Customers set City='Hyderabad' where CustomerID=2;
select * from Customers where CustomerID=2;
