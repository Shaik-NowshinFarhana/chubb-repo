using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp5_Inheritance;
{
    class Developer : Employee
    {
        public string ProgrammingLanguage { get; set; } = "";

        public void WriteCode()
        {
            Console.WriteLine(
                $"{Name} is writing {ProgrammingLanguage} code"
            );
        }
    }
}
```[cite: 10]

### Short Notes
* **Inheritance (`class Developer : Employee`):** `Developer` is the derived (child) class and `Employee` is the base (parent) class, so it reuses `Employee` members like `Name`[cite: 10].
* **Auto-property with default value:** `ProgrammingLanguage` uses `{ get; set; } = ""` to avoid null warnings on initialization[cite: 10].
* **Constructor watch-out:** If `Employee` only has a parameterized constructor (no parameterless one), `Developer` will fail to compile unless it calls `: base(...)` in its own constructor[cite: 1, 10].