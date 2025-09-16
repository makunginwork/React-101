import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const text1 = "CSMJU";
  const text2 = "สอบเสร็จแล้ว สบายใจจัง";
  const [status, setStatus] = useState(false); // true = เขียว, false = แดง
  const [fontSize, setFontSize] = useState(24);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{text1}</h1>
      <h2>{text2}</h2>

      <h1
        className={status ? "green-txt" : "red-txt"}
        style={{ fontSize: `${fontSize}px` }}
      >
        สถานะ
      </h1>

      <button onClick={() => setStatus(!status)}>
        สลับสี
      </button>

      <button onClick={() => setFontSize(fontSize + 2)}>
        ขยายตัวอักษร
      </button>

      <button onClick={() => setFontSize(fontSize - 2)}>
        ลดตัวอักษร
      </button>
    </div>
  );
}

export default App;