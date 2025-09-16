import { useState } from "react";

type Subject = {
  name: string;
  grade: string;
};

const gradePoints: Record<string, number> = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D+": 1.5,
  "D": 1.0,
  "F": 0.0,
  "W": 0.0
};

function GradeList() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("A");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, { name: subject, grade }]);
    setSubject("");
    setGrade("A");
  };

  const deleteSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    if (subjects.length === 0) return;
    const totalPoints = subjects.reduce((sum, s) => sum + (gradePoints[s.grade] || 0), 0);
    setGpa(totalPoints / subjects.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Grade List</h1>
      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="ชื่อวิชา"
      />
      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        {Object.keys(gradePoints).map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
      <button onClick={addSubject}>เพิ่มรายวิชา</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {subjects.map((s, index) => (
          <li
            key={index}
            style={{
              margin: "5px 0",
              color: s.grade === "F" ? "red" : "black"
            }}
          >
            {s.name} - {s.grade}
            <button
              onClick={() => deleteSubject(index)}
              style={{ marginLeft: 10, color: "red" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA}>คำนวณ GPA</button>
      {gpa !== null && <h2>GPA: {gpa.toFixed(2)}</h2>}
    </div>
  );
}

export default GradeList;