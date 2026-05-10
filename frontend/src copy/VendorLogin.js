import { useState } from "react";
import axios from "axios";

function VendorLogin() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/vendor-login", {
        phone,
        password
      });

      setMsg(res.data.message);
    } catch (error) {
      setMsg("Server error ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Vendor Login</h2>

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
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

      <h3>{msg}</h3>
    </div>
  );
}

export default VendorLogin;