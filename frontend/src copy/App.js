import CustomerSignup from "./CustomerSignup";
import Booking from "./Booking";
import VendorDashboard from "./VendorDashboard";

function App() {
  return (
    <div>
      <h1>QuickServe App</h1>

      <CustomerSignup />
      <Booking />

      <hr />

      <VendorDashboard />
    </div>
  );
}

export default App;