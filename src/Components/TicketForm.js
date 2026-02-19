import { useState } from "react";

function TicketForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) return alert("Invalid email!");
    onSubmit({ name, email, phone });
    setName(""); setEmail(""); setPhone("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"10px", marginBottom:"20px" }}>
      <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input type="tel" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} required />
      <button type="submit" style={{ padding:"10px", borderRadius:"6px", backgroundColor:"#4A90E2", color:"white", border:"none", cursor:"pointer" }}>Buy Ticket</button>
    </form>
  );
}

export default TicketForm;