using Microsoft.AspNetCore.Mvc;

namespace WEB_API.Models
{
    public class Course 
    {
       public int ID { get; set; }
        public string Name { get; set; } = "";
    }
}
//one to many --relationship