CREATE DATABASE EmployeeDB;
GO

USE EmployeeDB;
Go

INSERT INTO Employees
(EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('RahulSharma','IT',65000,'HYDERABAD','2024-01-15'),
('Priya Reddy', 'HR', 45000, 'Bangalore', '2023-06-10'),
('Arjun Kumar', 'IT', 85000, 'Hyderabad', '2022-03-12'),
('Sneha Patel', 'Finance', 55000, 'Mumbai', '2024-02-20'),
('Vikram Singh', 'Sales', 40000, 'Delhi', '2025-01-10'),
('Neha Gupta', 'IT', 75000, 'Bangalore', '2023-07-15'),
('Amit Verma', 'Finance', 60000, 'Mumbai', '2022-11-25'),
('Sara Ahmed', 'HR', 48000, 'Hyderabad', '2024-08-12'),
('Rohit Das', 'Sales', 52000, 'Delhi', '2023-09-18'),
('Anjali Rao', 'IT', 95000, 'Hyderabad', '2021-05-22');

-- SELECT CLAUSE
SELECT * from Employees;
select EmployeeName,Department from Employees;
SELECT * from Employees where Department='IT';
SELECT * from Employees where Salary > 60000;
SELECT * from Employees where Department='IT' AND City='Hyderabad';

-- UPDATE CLAUSE
update Employees SET Salary=70000 WHERE EmployeeID=1;
update Employees SET Salary=70000,City='Hyderabad' WHERE EmployeeID=2;
update Employees SET Salary=Salary*0.10 where Department='IT';
select* from Employees;

-- DELETE CLAUSE
DELETE FROM Employees where EmployeeID=5;
DELETE FROM Employees where City='Delhi';

-- TASK QUERIES
Select * from Employees where Department='Finance';
Select * from Employees where Salary>50000;
Select * from Employees where Department='IT'AND City='Bangalore';
