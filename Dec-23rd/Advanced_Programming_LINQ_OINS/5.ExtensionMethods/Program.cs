using System;
using Exercise5;

public class Program
{
    public static void Main()
    {
        string text = "Welcome to C Sharp";
        string word = "madam";

        Console.WriteLine($"text: \"{text}\"");
        Console.WriteLine($"WordCount:{text.WordCount()}");
        Console.WriteLine($"ReverseText:{text.ReverseText()}");
        Console.WriteLine($"IsPalindrome:{text.IsPalindrome()}");
        Console.WriteLine($"RemoveSpaces:{text.RemoveSpaces()}");

        Console.WriteLine();

        Console.WriteLine($"word: \"{word}\"");
        Console.WriteLine($"WordCount:{word.WordCount()}");
        Console.WriteLine($"ReverseText:{word.ReverseText()}");
        Console.WriteLine($"IsPalindrome:{word.IsPalindrome()}");
        Console.WriteLine($"RemoveSpaces:{word.RemoveSpaces()}");
    }
}