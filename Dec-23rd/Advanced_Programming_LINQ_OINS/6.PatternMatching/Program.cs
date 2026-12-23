using System;
using System.Collections.Generic;

public class SupportTicket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Priority { get; set; }
    public string Status { get; set; } = string.Empty;

    public SupportTicket(int ticketId, string description, int priority, string status)
    {
        TicketId = ticketId;
        Description = description;
        Priority = priority;
        Status = status;
    }
}

public class Program
{
    //1: Switch expression for priority classification
    public static string ClassifyPriority(int priority) => priority switch
    {
        1 => "Critical",
        2 => "High",
        3 => "Medium",
        4 => "Low",
        _ => "Invalid"
    };

    //2 & 3: Null + property pattern matching
    public static string ClassifyTicket(SupportTicket? ticket) => ticket switch
    {
        null => "Missing ticket (null)",
        { Priority: 1, Status: "Open" } => $"CRITICAL OPEN ALERT: {ticket.Description}",
        _ => $"{ClassifyPriority(ticket.Priority)} (Status: {ticket.Status}) - {ticket.Description}"
    };

    public static void Main()
    {
        var tickets = new List<SupportTicket?>
        {
            new SupportTicket(1, "Production DB outage", 1, "Open"),
            new SupportTicket(2, "Payment gateway timeout", 1, "Closed"),
            new SupportTicket(3, "Slow report export", 2, "In Progress"),
            new SupportTicket(4, "Typo on settings page", 4, "Open"),
            new SupportTicket(5, "Unknown priority ticket", 9, "Pending"),
            null
        };

        //4: Display the classification of every ticket
        foreach (var ticket in tickets)
        {
            string label = ticket is null ? "Ticket #N/A" : $"Ticket #{ticket.TicketId}";
            Console.WriteLine($"{label}: {ClassifyTicket(ticket)}");
        }
    }
}