CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY,
    AccountHolder VARCHAR(100),
    Balance DECIMAL(12,2)
);

--insert data into db
INSERT INTO Accounts VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);

SELECT * FROM Accounts;

-------------------transaction---------------------
begin transaction;

update Accounts
SET Balance=Balance-10000
where AccountID=101;

update Accounts
SET Balance=Balance+10000
where AccountID=102;

commit transaction;

select * from Accounts;

