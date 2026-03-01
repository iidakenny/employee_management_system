// Create a class called Employee (name, department) with a describe method that returns a formatted string about the employee.

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }    
    
    describe() {
        return `Name: ${this.name} | Department: ${this.department}`;
    }
}  

// Create a subclass called Manager that extends Employee and adds a teamSize property. Override the describe method to include the team size in the output.

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe() {
        return `${super.describe()} | Team Size: ${this.teamSize}`;
    }
}

// Created sample new employees and managers, and logged their descriptions to the console.

let emp1 = new Employee("George Clooney", "Sales");
let emp2 = new Employee("Brad Pitt", "Marketing");
let mgr1 = new Manager("Meryl Streep", "HR", 5);
let mrg2 = new Manager("Amanada Seyfried", "Finance", 13);

console.log(emp1.describe());
console.log(emp2.describe());
console.log(mgr1.describe());
console.log(mrg2.describe());

// Create a class called Company that has a list of employees and a method to add employees to the company. Implement a method to list all employees in the company.

class Company {
    constructor() {
        this.employees = [];        
    }
    addEmployee(employee) {
        this.employees.push(employee);
        }
    listEmployees() {
        this.employees.forEach(employee => {
            console.log(employee.describe());
        });
    }
}


// Created a new company and added the previously created employees and managers to the company. Finally, listed all employees in the company.

let myCompany = new Company();

myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mrg2);

console.log("All Employees in the Company:");
myCompany.listEmployees();