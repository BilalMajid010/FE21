
const firstNames = [
    "Ali", "Ahmed", "Bilal", "Usman", "Hamza",
    "Hassan", "Sara", "Ayesha", "Fatima", "Zain"
];

const lastNames = [
    "Khan", "Ahmed", "Malik", "Ali", "Sheikh",
    "Hussain", "Raza", "Iqbal"
];

const departments = [
    "IT", "HR", "Finance", "Marketing", "Sales"
];

const employees = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
    email: `employee${i + 1}@company.com`,
    department: departments[i % departments.length],
    salary: 40000 + (i % 20) * 5000
}));

export default employees;
