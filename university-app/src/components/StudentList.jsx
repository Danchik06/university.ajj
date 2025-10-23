import React from "react";

function StudentList({ students }) {
  return (
    <ul>
      {students.map((student, index) => (
        <li key={index}>
          {student.name} — {student.age} жас — {student.grade}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
