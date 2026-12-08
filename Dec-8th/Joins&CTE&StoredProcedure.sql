----------------------------------------Joins Concept------------------------------------------------------

-------------------------------------create a database JoinDB--------------------------------------------------------------------------------
CREATE DATABASE JoinDB;
GO

USE JoinDB;
GO

----------------------------------------create tables Employees,Departments--------------------------------------------------------------------------------
CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

---------------------------------insert the data into the tables------------------------------------------------------
INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');
select * from Departments;
select * from Employees;

--inner join---------------------------------------------------
select e.EmployeeName,d.DepartmentName
from Employees e
inner join Departments d
on e.DepartmentID=d.DepartmentID;

--left join-------------------------------------------
select e.EmployeeName,d.DepartmentName
from Employees e
left join Departments d
on e.DepartmentID=d.DepartmentID;

--right join------------------------------------
select e.EmployeeName,d.DepartmentName
from Employees e
right join Departments d
on e.DepartmentID=d.DepartmentID;

--outer join------------------------------------------------
select e.EmployeeName,d.DepartmentName
from Employees e
full outer join Departments d
on e.DepartmentID=d.DepartmentID;

--------------------CTE-Common Table Expression--------------------------------

WITH HighSalaryEmployees AS(
select EmployeeID,EmployeeName,Salary
FROM Employees
WHERE Salary>60000)
SELECT * from HighSalaryEmployees;

WITH EmployeeDetails AS(
SELECT e.EmployeeName,
e.Salary,
d.DepartmentName
from Employees e
INNER JOIN Departments d
on e.DepartmentID=d.DepartmentID)
select * from EmployeeDetails where DepartmentName='IT';


--stored procedure---------------------------------------------------------------------------------
CREATE PROCEDURE GetAllEmployees
AS
BEGIN 
    SELECT * from Employees;
END;
GO
-----------------------------------------------------
Exec GetAllEmployees


-----------------------------------------------------
CREATE PROCEDURE GetEmployeesByDepartment
    @DepartmentID INT
AS
Begin
    select * from Employees
    where DepartmentID=@DepartmentID;
END;
GO
------------------------------------------------------------
EXEC GetEmployeesByDepartment 101;
EXEC GetEmployeesByDepartment 102;
EXEC GetEmployeesByDepartment 103;


--------------------------------------
CREATE PROCEDURE GetEmployeesBySalary
    @MinSalary Decimal(10,2),
    @MaxSalary Decimal(10,2)
AS
BEGIN 
    SELECT EmployeeName,Salary
    From Employees
    WHERE Salary BETWEEN @MinSalary AND @MaxSalary;
END;
GO

EXEC GetEmployeesBySalary 45000,75000;

------------------------------------- DEFAULT PARAMETER-------------------
CREATE PROCEDURE GetHighSalaryEmployees
    @MinSalary DECIMAL(10,2)=50000
AS
BEGIN
    SELECT * 
    FROM Employees
    where Salary>@MinSalary;
END;
GO
---------------------
Exec GetHighSalaryEmployees
Exec GetHighSalaryEmployees 70000

-----------------------------------------
------STORED PROCEDURES WITH INSERT----------------
CREATE PROCEDURE AddEmployee
    @EmployeeName VARCHAR (100),
    @Salary Decimal(10,2),
    @Department






---------------------------if exists----------------
CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN 
    IF EXISTS(
    SELECT 1
    FROM Employees
    where EmployeeID=@EmployeeID
    )
    Begin
        Select *
        from Employees
        where EmployeeID=@EmployeeID;
    end
    else
    begin
        print 'Employee not found';
    end
end;
go

exec FindEmployee 1;
exec FindEmployee 999;
