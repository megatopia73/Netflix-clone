import { useState } from "react";
import Login from "./Login";
import Movies from "./Movies";

function App() {
  const [token, setToken] = useState(null);

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return <Movies />;
}

export default App;