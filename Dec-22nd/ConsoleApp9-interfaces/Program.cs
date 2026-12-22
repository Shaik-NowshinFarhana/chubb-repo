class Program
{
    public static void Main(string[]args)
    {
        INotification notification;
        notification =new EmailNotification();
        notification.Send("Welcome to the email application");

        notification = new SmsNotification();
        notification.Send("Welcome to the  sms  application");

        notification = new  WhatsAppNotification();
        notification.Send("Welcome to the  whatsapp  application");

    }
}