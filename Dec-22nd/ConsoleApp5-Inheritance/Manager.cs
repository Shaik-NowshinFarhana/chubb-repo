using ConsoleApp1;
using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp5_Inheritance;
{
    class Manager : Employee
    {
        public int TeamSize { get; set; }

        public void ManageTeam()
        {
            Console.WriteLine(
                $"{Name} manages {TeamSize} employees"
            );
        }
    }
}
```[cite: 11]

### Short Notes
* **Inheritance:** `Manager` derives from `Employee`, reusing inherited members like `Name`[cite: 11].
* **Auto-property:** `TeamSize` exposes read/write access with no extra validation[cite: 11].
* **Method:** `ManageTeam()` prints a formatted summary using string interpolation[cite: 11].
