import { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import './App.css';

function App() {

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [editStudent, setEditStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      if (editStudent) {
        setStudents(
          students.map((s) =>
            s.id === editStudent.id
              ? { ...student, id: editStudent.id }
              : s
          )
        );
        setEditStudent(null);
      } else {
        setStudents([...students, { ...student, id: Date.now() }]);
      }
      setIsLoading(false);
    }, 800); // 800ms loading simulation
  };

  const deleteStudent = (id) => {
    // Delete Confirmation Dialog (Requirement)
    const isConfirmed = window.confirm("Are you sure you want to delete this student?");
    
    if (isConfirmed) {
      setIsLoading(true);
      // Simulate API delay
      setTimeout(() => {
        setStudents(students.filter((s) => s.id !== id));
        setIsLoading(false);
      }, 800);
    }
  };

  return (
    <div className="glass-container">
      <h1>Students Table</h1>

      {/* Optional: Add a subtle loading banner or spinner here if needed */}
      {isLoading && <div style={{ color: '#6366f1', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }}>Processing... ⏳</div>}

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        isLoading={isLoading}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        setEditStudent={setEditStudent}
        isLoading={isLoading}
      />
    </div>
  );
}

export default App;