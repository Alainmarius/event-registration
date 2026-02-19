function AttendeeCard({ attendee, onDelete }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      background: "#f5f5f5",
      marginBottom: "10px",
      borderRadius: "6px"
    }}>
      <span>{attendee.name} ({attendee.email}) - {attendee.phone}</span>
      <button onClick={onDelete} style={{ backgroundColor:"#ff4c4c", color:"white", border:"none", padding:"5px 10px", borderRadius:"5px", cursor:"pointer" }}>
        Delete
      </button>
    </div>
  );
}

export default AttendeeCard;