import { useState } from "react";
import axios from "axios";

function CustomerSignup() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");

  // 📩 SEND OTP
  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/send-otp", {
        phone
      });

      setMsg(res.data.message);
      setStep(2);
    } catch (error) {
      setMsg("OTP send failed ❌");
    }
  };

  // 🔐 VERIFY OTP
  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/verify-otp", {
        phone,
        otp
      });

      setMsg(res.data.message);

      if (res.data.success) {
        setStep(3);
      }
    } catch (error) {
      setMsg("OTP verify failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer Signup (OTP)</h2>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <input
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <br /><br />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <br /><br />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {/* STEP 3 SUCCESS */}
      {step === 3 && (
        <h3 style={{ color: "green" }}>
          🎉 Signup Successful!
        </h3>
      )}

      <h3>{msg}</h3>
    </div>
  );
}

export default CustomerSignup;