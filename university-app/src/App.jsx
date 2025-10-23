import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import StudentChart from "./components/StudentChart";
import studentsData from "./data/data.json";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : studentsData;
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <h1>Студенттер тізімі</h1>
      <StudentForm addStudent={addStudent} />
      <StudentList students={students} />
      <StudentChart students={students} />
    </div>
  );
}

export default App;
