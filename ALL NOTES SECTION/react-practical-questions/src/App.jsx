import { useState } from "react";

function App() {
  const [input, setInput] = useState(false);

  return (
    <div>
      <h1>Input Password</h1>
      <input type={!input ? "password" : "text"} placeholder="Ente Password" />

      <button onClick={() => setInput(!input)}>
        {!input ? "Show" : "Hide"}
      </button>
    </div>
  );
}

export default App;
