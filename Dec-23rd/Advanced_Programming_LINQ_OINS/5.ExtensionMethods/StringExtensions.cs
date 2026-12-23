using System;

namespace Exercise5
{
    public static class StringExtensions
    {
        public static int WordCount(this string text)
        {
            if (string.IsNullOrWhiteSpace(text))
                return 0;

            return text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
        }

        public static string ReverseText(this string text)
        {
            if (string.IsNullOrEmpty(text))
                return string.Empty;

            char[] chars = text.ToCharArray();
            Array.Reverse(chars);
            return new string(chars);
        }

        public static bool IsPalindrome(this string text)
        {
            if (string.IsNullOrWhiteSpace(text))
                return false;

            string normalized = text.Replace(" ", string.Empty).ToLowerInvariant();
            return normalized == normalized.ReverseText();
        }

        public static string RemoveSpaces(this string text)
        {
            if (text is null)
                return string.Empty;

            return text.Replace(" ", string.Empty);
        }
    }
}