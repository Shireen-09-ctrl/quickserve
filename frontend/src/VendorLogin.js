import { useState } from "react";
import axios from "axios";

function VendorLogin({ setLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/vendor-login",
        { username, password }
      );

      if (res.data.success) {
        localStorage.setItem("vendorToken", res.data.token);
        setLogin(true);
      }

      setMsg(res.data.message);
    } catch (err) {
      setMsg("Error ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Vendor Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={login}>Login</button>

      <p>{msg}</p>
    </div>
  );
}

export default VendorLogin;