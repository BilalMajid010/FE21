
import { memo } from "react";

const EmployeeRow = memo(function EmployeeRow({ employee, onDelete }) {
    return (
        <tr>
            <td>{employee.id}</td>
            <td>{employee.name}</td>
            <td>{employee.email}</td>
            <td>{employee.department}</td>
            <td>Rs. {employee.salary.toLocaleString()}</td>
            <td>
                <button onClick={() => onDelete(employee.id)}>
                    Delete
                </button>
            </td>
        </tr>
    );
});

export default EmployeeRow;
