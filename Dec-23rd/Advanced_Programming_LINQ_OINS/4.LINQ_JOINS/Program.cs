class Student
{
    public int StudentId { get; set; }
    public string Name { get; set; }
    public int CourseId{ get; set; }

    public Student(int studentId,string name,int courseId)
    {
        StudentId = studentId;
        Name = name;
        CourseId = courseId;
    }
}
class Courses
{
    public int CourseId { get; set; }
    public string CourseName { get; set; }

    public Courses(int courseId,string courseName)
    {
        CourseId = courseId;
        CourseName = courseName;
    }
}

class Program
{
    public static void Main()
    {
        var students = new List<Student>
        {
            new Student(101,"Rahul",1),
            new Student(102, "Priya", 2),
            new Student(103, "Amit", 1),
            new Student(104, "Sneha", 3),
            new Student(105, "Kiran", 5)
        };
        var courses = new List<Courses>
        {
            new Courses(1, "C#"),
            new Courses(2, "Angular"),
            new Courses(3, "SQL"),
            new Courses(4, "Python")
        };

        //1: Inner join
        Console.WriteLine("=== Inner Join ===");
        var innerJoin = from s in students
                        join c in courses on s.CourseId equals c.CourseId
                        select new { s.Name, c.CourseName };
        foreach (var item in innerJoin)
        {
            Console.WriteLine($"{item.Name} -> {item.CourseName}");
        }


        //leftJoin 2,3
        Console.WriteLine("=== LeftJoin ===");
        var leftJoin = from s in students
                       join c in courses on s.CourseId equals c.CourseId into courseGroup
                       from c in courseGroup.DefaultIfEmpty()
                       select new
                       {
                           s.Name,
                           CourseName = c?.CourseName ?? "Not Assigned"
                       };

        foreach (var item in leftJoin)
        {
            Console.WriteLine($"{item.Name} -> {item.CourseName}");
        }

        //4
        Console.WriteLine("=== Student Count by CourseId ===");
        var groupedByCourse = students
            .GroupBy(s => s.CourseId)
            .Select(g => new { CourseId = g.Key, StudentCount = g.Count() });

        foreach (var group in groupedByCourse)
        {
            Console.WriteLine($"CourseId {group.CourseId}: {group.StudentCount} student(s)");
        }
    }
}