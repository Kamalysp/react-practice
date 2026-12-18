
// import { useState } from "react";

// function TempInput({ label, value, onChange }) {
//   return (
//     <label>
//       {label}: <input type="number" value={value} onChange={(e) => onChange(e.target.value)} />
//     </label>
//   );
// }

// export default function Converter() {
//   const [celsius, setCelsius] = useState("");

//   const toF = (c) => (c === "" ? "" : ((c * 9) / 5 + 32).toFixed(1));
//   const toC = (f) => (f === "" ? "" : (((f - 32) * 5) / 9).toFixed(1));

//   return (
//     <div>
//       <TempInput label="Celsius" value={celsius} onChange={setCelsius} />
//       <br />
//       <TempInput label="Fahrenheit" value={toF(celsius)} onChange={(f) => setCelsius(toC(f))} />
//     </div>
//   );
// }
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <p>Characters: {text.length}</p>
      <p>Words: {text.trim() === "" ? 0 : text.trim().split(/\s+/).length}</p>
    </div>
  );
}