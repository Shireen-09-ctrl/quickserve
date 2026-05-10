import { useEffect, useState } from "react";
import axios from "axios";

function VendorDashboard() {
  const [bookings, setBookings] = useState([]);

  // 🔥 THIS IS WHERE axios.get IS USED
  useEffect(() => {
    axios.get("http://localhost:5000/bookings")
      .then((res) => {
        setBookings(res.data); // data store in state
      })
      .catch((err) => {
        console.log("Error loading bookings:", err);
      });
  }, []);

  // update booking status
  const updateStatus = (id, status) => {
    axios.post("http://localhost:5000/update-booking", {
      id,
      status
    })
    .then(() => {
      // reload data after update
      axios.get("http://localhost:5000/bookings")
        .then((res) => setBookings(res.data));
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Vendor Dashboard</h2>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        bookings.map((b) => (
          <div
            key={b.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px"
            }}
          >
            <p><b>Customer:</b> {b.customer_phone}</p>
            <p><b>Service:</b> {b.service}</p>
            <p><b>Status:</b> {b.status}</p>

            {/* Buttons */}
            <button onClick={() => updateStatus(b.id, "accepted")}>
              Accept
            </button>

            <button onClick={() => updateStatus(b.id, "rejected")}>
              Reject
            </button>

            <button onClick={() => updateStatus(b.id, "completed")}>
              Mark as Delivered
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default VendorDashboard;