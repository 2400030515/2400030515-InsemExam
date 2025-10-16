import React, { useState } from 'react';

const Arr = () => {
  const [employees, setEmployees] = useState([
    { id: 30514, name: "hasini", salary: 100000 },
    { id: 30244, name: "Lasya", salary: 100000 },
    { id: 30323, name: "sujitha", salary: 100000 }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [eid, setEid] = useState('');
  const [ename, setEname] = useState('');
  const [esal, setEsal] = useState('');

  // Show input fields on Add Employee button click
  const handleAddButtonClick = () => {
    setShowForm(true);
  };

  // Delete last employee on Delete Employee button click
  const handleDeleteButtonClick = () => {
    setEmployees(prev => prev.slice(0, -1));
  };

  // Submit new employee
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!eid || !ename || !esal) return;

    const newEmployee = { id: eid, name: ename, salary: parseFloat(esal) };
    setEmployees(prev => [...prev, newEmployee]);

    // Reset input fields and hide form
    setEid('');
    setEname('');
    setEsal('');
    setShowForm(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>sal</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Actions Section Below the Table */}
      <div style={{ marginTop: '20px' }}>
        <button onClick={handleAddButtonClick} style={{ marginRight: '10px' }}>
          Add Employee
        </button>
        <button onClick={handleDeleteButtonClick}>
          Delete Employee
        </button>
      </div>

      {/* Show form when Add Employee is clicked */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          <div>
            <label>
              Employee ID:
              <input
                type="text"
                value={eid}
                onChange={(e) => setEid(e.target.value)}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Employee Name:
              <input
                type="text"
                value={ename}
                onChange={(e) => setEname(e.target.value)}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Salary:
              <input
                type="number"
                value={esal}
                onChange={(e) => setEsal(e.target.value)}
                required
              />
            </label>
          </div>
          <div style={{ marginTop: '10px' }}>
            <button type="submit" style={{ marginRight: '10px' }}>
              Submit
            </button>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Arr;
