class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; }
    public string Status { get; set; }

    public Ticket(int ticketId,string description, string status)
    {
        Description = description;
        Status = status;
        TicketId = ticketId;
    }
}