# Angular Fundamentals, Component Communication, Services & Routing

This `README.md` consolidates the notes, lab tasks, and code walkthroughs covering [Angular](https://angular.dev/) core concepts—from CLI setup, event binding, and two-way binding to parent–child communication (**Student Marks Management**), control flow (**Product List**), **Dependency Injection & Services**, and **Client-Side Routing**[cite: 1, 3, 4, 7].

---

## Table of Contents

1. [CLI Setup & Component Basics](#1-cli-setup--component-basics)
2. [Event Binding & Two-Way Binding](#2-event-binding--two-way-binding)
3. [Parent–Child Communication & Student Marks Management (SMM)](#3-parentchild-communication--student-marks-management-smm)
4. [Control Flow & Product List Lab (`product-list`)](#4-control-flow--product-list-lab-product-list)
5. [Decoupling, Dependency Injection & Angular Services](#5-decoupling-dependency-injection--angular-services)
6. [Client-Side Routing & Route Parameters (`routing-demo`)](#6-client-side-routing--route-parameters-routing-demo)
7. [Quick Architecture & Reference Summary](#7-quick-architecture--reference-summary)

---

## 1. CLI Setup & Component Basics

[Angular CLI](https://angular.dev/cli) scaffolds projects and components using standard conventions (`kebab-case` for folders, files, and selectors, and `PascalCase` for component classes)[cite: 4].

* **Create a workspace or project:**
  * `ng new compcomm`
  * `ng new routing-demo --routing --style=css --ssr=false`
* **Generate components:**
  * `ng g c employee`
  * `ng g c result-summary`
  * `ng g c update-marks`
  * `ng g c product-list`[cite: 4, 7]
* **Start the development server:**
  * `ng serve`
* **Stitching components together:**
  * Each component defines a `selector` in `@Component` (for example, `app-employee`, `app-result-summary`, `app-update-marks`, `app-product-list`)[cite: 1, 4, 7].
  * Standalone components are the default in modern Angular, so a parent component imports child component classes inside `@Component({ imports: [...] })`[cite: 1, 4, 7].
  * Once imported, the parent renders child elements in its template using their selector tags (such as `<app-employee />`, `<app-result-summary />`, or `<app-update-marks />`)[cite: 4].

---

## 2. Event Binding & Two-Way Binding

### Event Binding `(eventName)="handler()"`
Event binding listens for DOM or component events in the template and triggers methods on the component class[cite: 1].

* In the `Employee` salary example (`employee.ts` and `employee.html`):
  * `{{ salary }}` interpolates the initial `salary` (`85000`) into the template[cite: 1].
  * `(click)="increaseSalary()"`, `(click)="decreaseSalary()"`, and `(click)="resetSalary()"` invoke class methods to add **5000**, subtract **5000**, or reset `salary` back to **85000**[cite: 1].
* Always include parentheses `()` when invoking a handler method in `(click)` so the method runs on click.

### Two-Way Binding `[()]` ("Banana-in-a-Box")
Two-way binding keeps data synchronized between the UI/child and component state:

* **Form controls (`[(ngModel)]`):** Requires importing `FormsModule` from `@angular/forms`. Typing into an `<input>` updates the bound property/signal, and updating the property/signal programmatically updates the input.
* **Component-to-component (`model()`):** A child defines a writable `model()` signal, and the parent binds `[(prop)]="parentState"` so changes flow in both directions.
* **Under-the-hood expansion:** `[(x)]="target"` is shorthand for `[x]="target"` (property binding) plus `(xChange)="target = $event"` (event binding).

---

## 3. Parent–Child Communication & Student Marks Management (SMM)

The **Student Marks Management** task (`Student-Marks-Management`) illustrates one-way downward data flow via `input()` and one-way upward event flow via `output()`[cite: 3, 4].

* **Parent → Child (`input()` / `input.required()`):** Bound with `[prop]="value"` in the parent template and read as a signal inside the child[cite: 3, 4].
* **Child → Parent (`output()`):** Declared in the child, emitted with `.emit(payload)`, and caught in the parent template via `(eventName)="handler($event)"`[cite: 3, 4].

### Step-by-Step Flow in SMM
1. **Parent (`App`) owns source state & summary math:** Holds `studentName` (`Arjun Kumar`), starting `marks` (`math: 75`, `science: 80`, `english: 85`), `defaultMarks`, and `maxMarks` (`300`), and computes `totalMarks` (`240 / 300`), `percentage` (`80.00%`), and `result` (`PASS` if percentage `>= 40%`, else `FAIL`)[cite: 3, 4].
2. **Downward flow (`↓ input()`):** `App` passes summary values into `<app-result-summary>` and passes `marks` and `defaultMarks` into `<app-update-marks>`[cite: 3, 4].
3. **Upward flow (`↑ output()`):** Clicking `-` or `+` on **Mathematics**, **Science**, or **English** inside `<app-update-marks>` clamps the updated score between `0` and `100` and emits `marksChange`; clicking **Reset Marks** emits `resetMarks` with a copy of `defaultMarks`[cite: 3, 4].
4. **Automatic recalculation & refresh:** `App` updates `marks` upon receiving the emitted event, recalculates `totalMarks`, `percentage`, and `result`, and pushes the updated values back through `input()`[cite: 3, 4].

---

## 4. Control Flow & Product List Lab (`product-list`)

The `product-list` component exercises [Angular](https://angular.dev/guide/templates/control-flow) built-in control flow using sample products (`101` Laptop, `102` Smartphone, `103` Keyboard, `104` Monitor, `105` Mouse)[cite: 7].

* **`@for` & `$index`:** Iterates over products (`track product.id`) in a table and uses `$index` (`$index + 1` for 1-based serial numbers)[cite: 7].
* **`@if` / `@else if` / `@else`:** Renders **In Stock** (`stock > 5`), **Low Stock** (`stock` between `1` and `5`), or **Out of Stock** (`stock === 0`), and toggles list visibility via **Show Products / Hide Products**[cite: 7].
* **Delete, Clear All & `@empty`:** Supports deleting individual rows or clearing all products, displaying `"No products available"` via `@empty` when no products remain[cite: 7].
* **`@switch`:** Switches category details across `Electronics`, `Accessories`, and `Furniture`[cite: 7].

---

## 5. Decoupling, Dependency Injection & Angular Services

* **Why avoid tight coupling & SRP violations:** Mixing unrelated responsibilities inside one class (such as employee identity/payroll fields mixed with address fields) or creating dependencies directly with `new` inside a class couples consumers to concrete implementations and complicates testing and maintenance.
* **How they fit together:**
  * **Decoupling** is the architectural goal of separating UI components from data fetching and business/calculation logic.
  * **Dependency Injection (DI)** is the mechanism where external dependencies are provided to a class rather than instantiated manually inside it.
  * **Angular Service (`@Injectable`)** is the class that encapsulates shared state, calculations, or backend/API calls.
* **Injection approaches:** **Constructor Injection** (standard for required dependencies; `inject(...)` is also used in Angular functions/fields), **Property (Setter) Injection** (for optional dependencies), and **Method Injection** (passed into a single method).
* **Key benefits:** Singleton reuse (such as `providedIn: 'root'`), easy mocking/unit testing, and cleaner components dedicated to presentation and user events.

---

## 6. Client-Side Routing & Route Parameters (`routing-demo`)

Client-side routing maps URL paths to views inside a Single Page Application (SPA) without full browser page reloads.

* **Routing table (`app.routes.ts`):** Defines ordered `Routes` matching URL paths from top to bottom (such as `''` → `Home`, `'employees'` → `Employees`, `'employees/:id'` → `EmployeeDetails`, `'about'` → `About`).
* **Shell layout & outlet (`app.html`):** Shared UI elements (like a `<nav>` bar) stay rendered outside `<router-outlet>`, while `<router-outlet>` swaps the active route component when navigating via `routerLink` or `Router.navigate(...)`.
* **Route (Path) Parameters vs. Query Parameters:**
  * **Route parameters (`employees/:id`):** Defined with `:id` in `app.routes.ts`, passed as `['/employees', emp.id]`, and read via `activatedRoute.snapshot.paramMap.get('id')` or `activatedRoute.paramMap` (returns `string | null`, so convert with `Number(...)` for numeric IDs).
  * **Query parameters (`?role=dev&active=true`):** Passed via `[queryParams]` or `{ queryParams: ... }` for optional filters/settings and read via `paramMap` / `queryParamMap`.

---

## 7. Quick Architecture & Reference Summary

| Topic | Key Syntax / API | Core Role |
| :--- | :--- | :--- |
| **Event Binding** | `(click)="handler()"` | Handle DOM/user events in templates[cite: 1] |
| **Two-Way Binding** | `[(ngModel)]`, `model()` | Sync values across UI/child and component state |
| **Parent → Child** | `input()` / `input.required()`, `[prop]` | Pass read-only data down to child components[cite: 3, 4] |
| **Child → Parent** | `output()`, `.emit()`, `(event)` | Emit actions or state updates up to parent[cite: 3, 4] |
| **Control Flow** | `@for`, `@if`, `@else`, `@empty`, `@switch` | Loop, conditionally render, switch views, and handle empty lists[cite: 7] |
| **Service & DI** | `@Injectable({ providedIn: 'root' })`, `constructor(...)` / `inject(...)` | Isolate logic/APIs and supply dependencies cleanly |
| **Client Routing** | `Routes`, `routerLink`, `<router-outlet>`, `ActivatedRoute` | Switch SPA views and read path/query parameters |
