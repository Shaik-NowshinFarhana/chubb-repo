using Dapper;
using Microsoft.Data.SqlClient;

string connectionString = "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

// 1. Object mapping: Retrieve all books
using (SqlConnection conn = new SqlConnection(connectionString))
{
    Console.WriteLine("1.All Books (Dapper):");
    var books = conn.Query<Book>("SELECT Id, Title, Category, AvailableCopies FROM Books");
    foreach (var b in books)
    {
        Console.WriteLine($"   [{b.Id}] {b.Title} | {b.Category} | Copies: {b.AvailableCopies}");
    }
}

// 2. Read by ID
Console.Write("\n2. Enter a Book ID to look up: ");
if (int.TryParse(Console.ReadLine(), out int searchId))
{
    using SqlConnection conn = new SqlConnection(connectionString);
    var book = conn.QuerySingleOrDefault<Book>(
        "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Id = @Id",
        new { Id = searchId });

    if (book is null)
        Console.WriteLine($"   Book with ID {searchId} does not exist.");
    else
        Console.WriteLine($"   Found: [{book.Id}] {book.Title} | {book.Category} | Copies: {book.AvailableCopies}");
}
// 3. Insert 'Computer Networks' and update copies to 9
int newBookId;
using (SqlConnection conn = new SqlConnection(connectionString))
{
    string insertSql = @"INSERT INTO Books (Title, Category, AvailableCopies)
                         VALUES (@Title, @Category, @AvailableCopies);
                         SELECT CAST(SCOPE_IDENTITY() AS INT);";

    newBookId = conn.QuerySingle<int>(insertSql, new
    {
        Title = "Computer Networks",
        Category = "Technology",
        AvailableCopies = 4
    });
    Console.WriteLine($"\n3a. Inserted 'Computer Networks' with ID: {newBookId}");

    int updated = conn.Execute(
        "UPDATE Books SET AvailableCopies = @Copies WHERE Id = @Id",
        new { Copies = 9, Id = newBookId });
    Console.WriteLine($"3b. Updated copies to 9 (Rows affected: {updated})");
}
// 4. Delete the newly added book by ID
using (SqlConnection conn = new SqlConnection(connectionString))
{
    int deleted = conn.Execute("DELETE FROM Books WHERE Id = @Id", new { Id = newBookId });
    Console.WriteLine($"\n4. Deleted 'Computer Networks' (Rows affected: {deleted})");
}

// 5. Asynchronous operations: Display books and add 'Nature Guide'
Console.WriteLine("\n5. Async Operations:");
using (SqlConnection conn = new SqlConnection(connectionString))
{
    await conn.OpenAsync();

    var asyncBooks = await conn.QueryAsync<Book>("SELECT Id, Title, Category, AvailableCopies FROM Books");
    foreach (var b in asyncBooks)
    {
        Console.WriteLine($"   [{b.Id}] {b.Title} | {b.Category} | Copies: {b.AvailableCopies}");
    }

    int added = await conn.ExecuteAsync(
        "INSERT INTO Books (Title, Category, AvailableCopies) VALUES (@Title, @Category, @AvailableCopies)",
        new { Title = "Nature Guide", Category = "Science", AvailableCopies = 3 });
    Console.WriteLine($"   Added 'Nature Guide' asynchronously (Rows affected: {added})");
}
public class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public int AvailableCopies { get; set; }
    public string Category { get; set; } = string.Empty;
}