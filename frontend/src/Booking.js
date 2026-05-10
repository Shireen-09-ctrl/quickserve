import { useState } from "react";
import axios from "axios";

function Booking() {
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [msg, setMsg] = useState("");

  const bookService = async () => {
    try {
      const res = await axios.post("http://localhost:5000/book-service", {
        phone,
        service
      });

      setMsg(res.data.message);
    } catch (error) {
      setMsg("Booking failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Service</h2>

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Service (AC Repair, Cleaning)"
        value={service}
        onChange={(e) => setService(e.target.value)}
      />
      <br /><br />

      <button onClick={bookService}>Book Now</button>

      <h3>{msg}</h3>
    </div>
  );
}

export default Booking;