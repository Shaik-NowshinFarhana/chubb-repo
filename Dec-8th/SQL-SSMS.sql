--database creation
CREATE DATABASE CompanyDB;
GO

USE CompanyDB;
GO

--Departments table creation 

CREATE TABLE Departments(DepartmentID INT PRIMARY KEY IDENTITY(1,1),
DepartmantName VARCHAR(100) NOT NULL UNIQUE,
Manager VARCHAR(100)
);

--employees table creation

CREATE TABLE Employees(
EmployeeID INT PRIMARY KEY IDENTITY(1,1),
EmployeeName VARCHAR(100) NOT NULL,
Salary DECIMAL(10,2),
DepartmentID INT NOT NULL,
FOREIGN KEY (DepartmentID)
REFERENCES Departments(DepartmentID));

--skills table
CREATE TABLE Skills(
SkillID INT PRIMARY KEY IDENTITY(1,1),
SkillName VARCHAR(100)NOT NULL UNIQUE);

--Employeesskills table
CREATE TABLE EmployeeSkills(EmployeeID INT ,SkillID INT,
PRIMARY KEY (EmployeeID,SkillID),
FOREIGN KEY(EmployeeID) REFERENCES Employees(EmployeeID),
FOREIGN KEY(SkillID) REFERENCES Skills(SkillID)
);

--inserting values
INSERT INTO Departments (DepartmantName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');
select * from Departments;

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);
select * from Employees;

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');
select * from Skills;

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);
select * from EmployeeSkills;
