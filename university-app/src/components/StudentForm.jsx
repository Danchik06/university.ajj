import React, { useState } from "react";

function StudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !grade) {
      alert("Барлық өрістерді толтырыңыз!");
      return;
    }
    addStudent({ name, age, grade });
    setName("");
    setAge("");
    setGrade("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Аты-жөні"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Жасы"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        type="text"
        placeholder="Бағалары"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button type="submit">Қосу</button>
    </form>
  );
}

export default StudentForm;
