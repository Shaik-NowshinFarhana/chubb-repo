using Microsoft.Data.SqlClient;

string connectionString = "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

//1.connection check using a using block
using (SqlConnection connection = new SqlConnection(connectionString))
{
    connection.Open();
    Console.WriteLine("1.connected to LibraryPracticeDB Succesfully \n");
}
//2.Read all books

Console.WriteLine("2.All books;");
using (SqlConnection connection=new SqlConnection(connectionString))
{
    connection.Open();
    using SqlCommand cmd = new SqlCommand("SELECT Id,Title,Category,AvailableCopies FROM Books", connection);
    using SqlDataReader reader = cmd.ExecuteReader();
    while(reader.Read())
    {
        Console.WriteLine($"[{reader["Id"]}] {reader["Title"]} | {reader["Category"]} | Copies: {reader["AvailableCopies"]}");
    }
}

// 3. Filter by category (parameterized)
Console.Write("\n3. Enter a category to filter (e.g., Fiction, Technology): ");
string? category = Console.ReadLine()?.Trim();
using (SqlConnection conn = new SqlConnection(connectionString))
{
    conn.Open();
    string sql = "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Category = @Category";
    using SqlCommand cmd = new SqlCommand(sql, conn);
    cmd.Parameters.AddWithValue("@Category", category ?? "");
    using SqlDataReader reader = cmd.ExecuteReader();
    bool found = false;
    while (reader.Read())
    {
        found = true;
        Console.WriteLine($"   [{reader["Id"]}] {reader["Title"]} | Copies: {reader["AvailableCopies"]}");
    }
    if (!found) Console.WriteLine("   No books found in that category.");
}

// 4. Insert 'Data Structures' and get its new ID
int newBookId;
using (SqlConnection conn = new SqlConnection(connectionString))
{
    conn.Open();
    string insertSql = @"INSERT INTO Books (Title, Category, AvailableCopies)
                         OUTPUT INSERTED.Id
                         VALUES (@Title, @Category, @Copies)";
    using SqlCommand cmd = new SqlCommand(insertSql, conn);
    cmd.Parameters.AddWithValue("@Title", "Data Structures");
    cmd.Parameters.AddWithValue("@Category", "Technology");
    cmd.Parameters.AddWithValue("@Copies", 5);
    newBookId = (int)cmd.ExecuteScalar();
    Console.WriteLine($"\n4. Inserted 'Data Structures' with ID: {newBookId}");
}

// 5. Update to 7 copies, then delete only that book by ID
using (SqlConnection conn = new SqlConnection(connectionString))
{
    conn.Open();
    string updateSql = "UPDATE Books SET AvailableCopies = @Copies WHERE Id = @Id";
    using (SqlCommand cmd = new SqlCommand(updateSql, conn))
    {
        cmd.Parameters.AddWithValue("@Copies", 7);
        cmd.Parameters.AddWithValue("@Id", newBookId);
        int updated = cmd.ExecuteNonQuery();
        Console.WriteLine($"5a. Updated rows: {updated}");
    }

    string deleteSql = "DELETE FROM Books WHERE Id = @Id";
    using (SqlCommand cmd = new SqlCommand(deleteSql, conn))
    {
        cmd.Parameters.AddWithValue("@Id", newBookId);
        int deleted = cmd.ExecuteNonQuery();
        Console.WriteLine($"5b. Deleted rows: {deleted}");
    }
}

// 6. Scalar: Total number of books
using (SqlConnection conn = new SqlConnection(connectionString))
{
    conn.Open();
    using SqlCommand cmd = new SqlCommand("SELECT COUNT(*) FROM Books", conn);
    int totalBooks = (int)cmd.ExecuteScalar();
    Console.WriteLine($"\n6. Total books in library: {totalBooks}");
}


// 7. Transaction: Borrow book ID 1 with L003 (commit), then repeat (rollback)
Console.WriteLine("\n7. Transaction tests:");
BorrowBook(connectionString, bookId: 1, loanCode: "L003", borrower: "Anil");
BorrowBook(connectionString, bookId: 1, loanCode: "L003", borrower: "Anil"); // Triggers PK error & rollback

static void BorrowBook(string connStr, int bookId, string loanCode, string borrower)
{
    using SqlConnection conn = new SqlConnection(connStr);
    conn.Open();
    using SqlTransaction tx = conn.BeginTransaction();

    try
    {
        // Prevent borrowing if no copies are available
        string checkSql = "SELECT AvailableCopies FROM Books WHERE Id = @Id";
        using (SqlCommand checkCmd = new SqlCommand(checkSql, conn, tx))
        {
            checkCmd.Parameters.AddWithValue("@Id", bookId);
            object? result = checkCmd.ExecuteScalar();
            if (result == null)
                throw new InvalidOperationException($"Book ID {bookId} does not exist.");

            int copies = (int)result;
            if (copies <= 0)
                throw new InvalidOperationException($"No copies available for Book ID {bookId}.");
        }

        // Reduce available copies
        string updateSql = "UPDATE Books SET AvailableCopies = AvailableCopies - 1 WHERE Id = @Id";
        using (SqlCommand updateCmd = new SqlCommand(updateSql, conn, tx))
        {
            updateCmd.Parameters.AddWithValue("@Id", bookId);
            updateCmd.ExecuteNonQuery();
        }

        // Insert loan record
        string loanSql = "INSERT INTO BookLoans (LoanCode, BookId, Borrower) VALUES (@LoanCode, @BookId, @Borrower)";
        using (SqlCommand loanCmd = new SqlCommand(loanSql, conn, tx))
        {
            loanCmd.Parameters.AddWithValue("@LoanCode", loanCode);
            loanCmd.Parameters.AddWithValue("@BookId", bookId);
            loanCmd.Parameters.AddWithValue("@Borrower", borrower);
            loanCmd.ExecuteNonQuery();
        }

        tx.Commit();
        Console.WriteLine($"   SUCCESS: Loan {loanCode} committed for {borrower}.");
    }
    catch (Exception ex)
    {
        tx.Rollback();
        Console.WriteLine($"   ROLLED BACK ({loanCode}): {ex.Message}");
    }
}