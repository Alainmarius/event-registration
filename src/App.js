import { useState } from "react";
import TicketForm from "./Components/TicketForm";
import AdminDashboard from "./Components/AdminDashboard";

function App() {
  // Load attendees from localStorage, default to empty array
  const [attendees, setAttendees] = useState(() => {
    const saved = localStorage.getItem("attendees");
    return saved ? JSON.parse(saved) : [];
  });

  const [submitted, setSubmitted] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleRegister = (attendee)=>{
    const updated = [...attendees, attendee];
    setAttendees(updated);
    localStorage.setItem("attendees", JSON.stringify(updated));
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth:"600px", margin:"40px auto", fontFamily:"Arial" }}>
      {/* Switch button */}
      <button onClick={()=>setIsAdmin(!isAdmin)} style={{ marginBottom:"20px", padding:"8px 12px", cursor:"pointer" }}>
        {isAdmin ? "Switch to Customer" : "Switch to Admin"}
      </button>

      {isAdmin ? (
        <AdminDashboard attendees={attendees} setAttendees={setAttendees} />
      ) : submitted ? (
        <div style={{ padding:"20px", background:"#e6f7ff", borderRadius:"8px" }}>
          <h2>✅ Ticket Purchased Successfully!</h2>
          <p>Please check your email for confirmation.</p>
        </div>
      ) : (
        <TicketForm onSubmit={handleRegister} />
      )}
    </div>
  );
}

export default App;