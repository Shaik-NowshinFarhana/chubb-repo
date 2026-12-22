class Library
{
    private int availableBooks = 50;//readonly

    public int AvailableBooks
    {
        get
        {
            return availableBooks;
        }
    }

    public void AddBooks(int quantity)
    {
        if (quantity > 0)
        {
            availableBooks += quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity");
        }
    }

    public void BorrowBooks(int quantity)
    {
        if (quantity > 0 && quantity <= availableBooks)
        {
            availableBooks -= quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity or insufficient books");
        }
    }
}
```[cite: 5, 6]

### Short Notes
* **Read-only property:** `AvailableBooks` has only a `get` accessor (no `set`), so callers can read the count but cannot overwrite it directly[cite: 5].
* **Command methods (`AddBooks`, `BorrowBooks`):** Mutate `availableBooks` only after validating `quantity > 0` and (for borrowing) `quantity <= availableBooks`[cite: 5, 6].
* **Encapsulation payoff:** Prevents negative stock or borrowing more books than exist[cite: 5, 6].class Library
{
    private int availableBooks = 50;

    public int AvailableBooks
    {
        get
        {
            return availableBooks;
        }
    }

    public void AddBooks(int quantity)
    {
        if (quantity > 0)
        {
            availableBooks += quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity");
        }
    }

    public void BorrowBooks(int quantity)
    {
        if (quantity > 0 && quantity <= availableBooks)
        {
            availableBooks -= quantity;
        }
        else
        {
            Console.WriteLine("Invalid quantity or insufficient books");
        }
    }
}
```[cite: 5, 6]

### Short Notes
* **Read-only property:** `AvailableBooks` has only a `get` accessor (no `set`), so callers can read the count but cannot overwrite it directly[cite: 5].
* **Command methods (`AddBooks`, `BorrowBooks`):** Mutate `availableBooks` only after validating `quantity > 0` and (for borrowing) `quantity <= availableBooks`[cite: 5, 6].
* **Encapsulation payoff:** Prevents negative stock or borrowing more books than exist[cite: 5, 6].