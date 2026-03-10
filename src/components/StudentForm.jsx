import { useState, useEffect } from 'react';

function StudentForm({ addStudent, editStudent, isLoading }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    if (editStudent) {
      setForm(editStudent);
    } else {
      setForm({ name: "", email: "", age: "" });
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.age) {
      alert("Please fill out all fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (isNaN(form.age) || Number(form.age) <= 0) {
      alert("Please enter a valid age.");
      return;
    }

    const studentData = editStudent
      ? { ...form, id: editStudent.id }
      : { ...form };

    addStudent(studentData);

    setForm({
      name: "",
      email: "",
      age: ""
    });
  };

  return (
    <form className="form-layout" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        disabled={isLoading}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        disabled={isLoading}
      />

      <input
        name="age"
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
        disabled={isLoading}
      />

      <button type="submit" disabled={isLoading} style={{ opacity: isLoading ? 0.6 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}>
        {isLoading ? "Wait..." : editStudent ? "Update" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;