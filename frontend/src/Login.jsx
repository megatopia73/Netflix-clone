function Login({ setToken }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const login = async () => {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await res.json();
      if (data.token) setToken(data.token);
    };
  
    return (
      <div className="login">
        <div className="login-box">
          <h2>Sign In</h2>
          <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
          <button onClick={login}>Login</button>
        </div>
      </div>
    );
  }