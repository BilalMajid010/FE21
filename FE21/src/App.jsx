
import { memo, Profiler, useCallback, useMemo, useState } from "react";
import employeesData from "./data/employees";
import EmployeeRow from "./components/EmployeeRow";

function NormalBox() {
    console.log("Normal component rendered");
    return <p>Normal component</p>;
}

const MemoBox = memo(function MemoBox() {
    console.log("Memo component rendered");
    return <p>Memoized component</p>;
});

function App() {
    const [employees, setEmployees] = useState(employeesData);
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All");
    const [sortBy, setSortBy] = useState("name");
    const [count, setCount] = useState(0);

    const filteredEmployees = useMemo(() => {
        let result = employees.filter((emp) => {
            const matchesSearch =
                emp.name.toLowerCase().includes(search.toLowerCase()) ||
                emp.email.toLowerCase().includes(search.toLowerCase());

            const matchesDepartment =
                department === "All" || emp.department === department;

            return matchesSearch && matchesDepartment;
        });

        result.sort((a, b) => {
            if (sortBy === "salary") {
                return a.salary - b.salary;
            }

            return a.name.localeCompare(b.name);
        });

        return result;
    }, [employees, search, department, sortBy]);

    const departmentStats = useMemo(() => {
        return employees.reduce((stats, emp) => {
            stats[emp.department] = (stats[emp.department] || 0) + 1;
            return stats;
        }, {});
    }, [employees]);

    const handleDelete = useCallback((id) => {
        setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }, []);

    const handleProfile = (id, phase, actualDuration) => {
        console.log(
            `${id} ${phase}: ${actualDuration.toFixed(2)}ms`
        );
    };

    return (
        <div className="container">
            <h1>Employee Dashboard</h1>
            <p className="subtitle">Manage and view employee records</p>

            <div className="stats">
                <div className="card">
                    <h3>Total Employees</h3>
                    <h2>{employees.length}</h2>
                </div>

                {Object.entries(departmentStats).map(([name, total]) => (
                    <div className="card" key={name}>
                        <h3>{name}</h3>
                        <h2>{total}</h2>
                    </div>
                ))}
            </div>

            <div className="controls">
                <input
                    type="text"
                    placeholder="Search employees..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="All">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="name">Sort by Name</option>
                    <option value="salary">Sort by Salary</option>
                </select>
            </div>

            <p>Showing {filteredEmployees.length} employees</p>

            <div className="table-container">
                <Profiler id="EmployeeTable" onRender={handleProfile}>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEmployees.map((emp) => (
                                <EmployeeRow
                                    key={emp.id}
                                    employee={emp}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </tbody>
                    </table>
                </Profiler>

                {filteredEmployees.length === 0 && (
                    <p className="empty">No employees found.</p>
                )}
            </div>

            <section className="render-demo">
                <h2>Re-render Comparison</h2>
                <p>Click the button and check the browser console.</p>

                <button onClick={() => setCount(count + 1)}>
                    Re-render Parent: {count}
                </button>

                <NormalBox />
                <MemoBox />
            </section>
        </div>
    );
}

export default App;
