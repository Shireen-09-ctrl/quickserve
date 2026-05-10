import { useEffect, useState } from "react";
import axios from "axios";

function VendorDashboard() {
  const [bookings, setBookings] = useState([]);

  // Load all bookings
  const loadBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/bookings");
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Update booking status
  const updateStatus = async (id, status) => {
    try {
      await axios.post("http://localhost:5000/update-booking", {
        id,
        status
      });

      loadBookings(); // refresh
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧑‍🔧 Vendor Dashboard</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b) => (
          <div
            key={b.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              borderRadius: "8px"
            }}
          >
            <p><b>Customer:</b> {b.customer_phone}</p>
            <p><b>Service:</b> {b.service}</p>
            <p><b>Status:</b> {b.status}</p>

            <button
              onClick={() => updateStatus(b.id, "accepted")}
              style={{ marginRight: "5px" }}
            >
              Accept
            </button>

            <button
              onClick={() => updateStatus(b.id, "rejected")}
              style={{ marginRight: "5px" }}
            >
              Reject
            </button>

            <button
              onClick={() => updateStatus(b.id, "completed")}
            >
              Complete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default VendorDashboard;