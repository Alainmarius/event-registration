import AttendeeCard from "./AttendeeCard";

function AdminDashboard({ attendees, setAttendees }) {
  const deleteAttendee = (index)=>{
    const updated = attendees.filter((_,i)=>i!==index);
    setAttendees(updated);
    localStorage.setItem("attendees", JSON.stringify(updated));
  };

  if(!attendees || attendees.length === 0) return (
    <div style={{ maxWidth:"600px", margin:"40px auto", fontFamily:"Arial" }}>
      <h1>Admin Dashboard</h1>
      <p>No tickets purchased yet.</p>
    </div>
  );

  return (
    <div style={{ maxWidth:"600px", margin:"40px auto", fontFamily:"Arial" }}>
      <h1>Admin Dashboard</h1>
      {attendees.map((attendee,index)=>(
        <AttendeeCard key={index} attendee={attendee} onDelete={()=>deleteAttendee(index)} />
      ))}
    </div>
  );
}

export default AdminDashboard;