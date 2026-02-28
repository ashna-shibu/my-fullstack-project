// import { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function CustomerDashboard() {
//   const navigate = useNavigate();

//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [replies, setReplies] = useState([]);
//   const [replyMessage, setReplyMessage] = useState("");

//   const [subject, setSubject] = useState("");
//   const [description, setDescription] = useState("");
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // =========================
//   // LOGOUT
//   // =========================
//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   const fetchTickets = async () => {
//     try {
//       const res = await api.get("/tickets/my");
//       setTickets(res.data);
//     } catch {
//       console.error("Failed to load tickets");
//     }
//   };

//   useEffect(() => {
//     fetchTickets();
//   }, []);

//   const loadReplies = async (ticketId) => {
//     try {
//       const res = await api.get(`/tickets/${ticketId}/replies`);
//       setReplies(res.data);
//     } catch {
//       console.error("Failed to load replies");
//     }
//   };

//   const handleCreateTicket = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       formData.append("subject", subject);
//       formData.append("description", description);
//       if (file) formData.append("file", file);

//       await api.post("/tickets/raise", formData);

//       alert("Ticket raised successfully 🎉");

//       setSubject("");
//       setDescription("");
//       setFile(null);

//       fetchTickets();
//     } catch {
//       alert("Failed to raise ticket");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const sendReply = async () => {
//     if (!replyMessage.trim()) return;

//     try {
//       await api.post(`/tickets/${selectedTicket.id}/reply`, {
//         message: replyMessage,
//       });

//       setReplyMessage("");
//       loadReplies(selectedTicket.id);
//       fetchTickets();
//     } catch {
//       alert("Failed to send reply");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       {/* LEFT PANEL */}
//       <div style={styles.leftPanel}>
//         <h3>Information</h3>

//         {/* LOGOUT BUTTON */}
//         <button style={styles.logoutBtn} onClick={handleLogout}>
//           Logout
//         </button>

//         <div style={styles.section}>
//           <h4>Terms & Conditions</h4>
//           <p>
//             By raising a ticket, you agree to comply with company policies.
//           </p>
//         </div>

//         <div style={styles.section}>
//           <h4>Previous Tickets</h4>

//           {tickets.length === 0 ? (
//             <p>No tickets raised yet.</p>
//           ) : (
//             <ul style={styles.ticketList}>
//               {tickets.map((ticket) => (
//                 <li
//                   key={ticket.id}
//                   style={styles.ticketItem}
//                   onClick={() => {
//                     setSelectedTicket(ticket);
//                     loadReplies(ticket.id);
//                   }}
//                 >
//                   <strong>{ticket.subject}</strong>
//                   <div style={styles.meta}>
//                     <span>Status: {ticket.status}</span>
//                     <span>Priority: {ticket.priority}</span>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* RIGHT PANEL */}
//       <div style={styles.rightPanel}>
//         {!selectedTicket ? (
//           <>
//             <h2>Create Ticket</h2>

//             <form onSubmit={handleCreateTicket} style={styles.form}>
//               <input
//                 value={subject}
//                 onChange={(e) => setSubject(e.target.value)}
//                 placeholder="Subject"
//                 required
//                 style={styles.input}
//               />

//               <textarea
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 rows="5"
//                 placeholder="Description"
//                 required
//                 style={styles.textarea}
//               />

//               <input
//                 type="file"
//                 onChange={(e) => setFile(e.target.files[0])}
//               />

//               <button style={styles.button} disabled={loading}>
//                 {loading ? "Submitting..." : "Submit Ticket"}
//               </button>
//             </form>
//           </>
//         ) : (
//           <>
//             <button
//               onClick={() => setSelectedTicket(null)}
//               style={styles.backBtn}
//             >
//               ← Back
//             </button>

//             <h2>{selectedTicket.subject}</h2>

//             <div style={styles.chatBox}>
//               {replies.map((r, idx) => (
//                 <div key={idx}>
//                   <strong>{r.agent_id ? "Agent" : "You"}:</strong>
//                   <p>{r.message}</p>
//                 </div>
//               ))}
//             </div>

//             <textarea
//               value={replyMessage}
//               onChange={(e) => setReplyMessage(e.target.value)}
//               rows="3"
//               style={styles.textarea}
//             />

//             <button onClick={sendReply} style={styles.button}>
//               Send Reply
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: { display: "flex", height: "100vh", backgroundColor: "#f4f6f8" },
//   leftPanel: { width: "30%", padding: 20, background: "#fff" },
//   rightPanel: { width: "70%", padding: 30 },
//   ticketList: { listStyle: "none", padding: 0 },
//   ticketItem: { padding: 10, border: "1px solid #ddd", marginBottom: 10 },
//   meta: { fontSize: 12, color: "#555" },
//   form: { background: "#fff", padding: 20, borderRadius: 8 },
//   input: { width: "100%", padding: 10, marginBottom: 15 },
//   textarea: { width: "100%", padding: 10, marginBottom: 15 },
//   button: { padding: 10, background: "#1976d2", color: "#fff", border: "none" },
//   logoutBtn: {
//     background: "#ef4444",
//     color: "#fff",
//     border: "none",
//     padding: "8px 12px",
//     borderRadius: 6,
//     marginBottom: 20,
//     cursor: "pointer",
//   },
//   chatBox: { background: "#fff", padding: 10, marginBottom: 10 },
// };


import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../styles/customer.css";

export default function CustomerDashboard() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyMessage, setReplyMessage] = useState("");

  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const fetchTickets = async () => {
    try {
      const res = await api.get("/tickets/my");
      setTickets(res.data);
    } catch {
      console.error("Failed to load tickets");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const loadReplies = async (ticketId) => {
    try {
      const res = await api.get(`/tickets/${ticketId}/replies`);
      setReplies(res.data);
    } catch {
      console.error("Failed to load replies");
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("subject", subject);
      formData.append("description", description);
      if (file) formData.append("file", file);

      await api.post("/tickets/raise", formData);

      alert("Ticket raised successfully 🎉");

      setSubject("");
      setDescription("");
      setFile(null);

      fetchTickets();
    } catch {
      alert("Failed to raise ticket");
    } finally {
      setLoading(false);
    }
  };

  const sendReply = async () => {
    if (!replyMessage.trim()) return;

    try {
      await api.post(`/tickets/${selectedTicket.id}/reply`, {
        message: replyMessage,
      });

      setReplyMessage("");
      loadReplies(selectedTicket.id);
      fetchTickets();
    } catch {
      alert("Failed to send reply");
    }
  };

  return (
    <div className="customer-page">
      {/* LEFT PANEL */}
      <div className="customer-left">
        <h3>Information</h3>

        {/* <button className="customer-logout" onClick={handleLogout}>
          Logout
        </button> */}

        <div className="customer-section">
          <h4>Terms & Conditions</h4>
          <p>
            By raising a ticket, you agree to comply with company policies.
          </p>
        </div>

        <div className="customer-section">
          <h4>Previous Tickets</h4>

          {tickets.length === 0 ? (
            <p>No tickets raised yet.</p>
          ) : (
            <ul className="ticket-list">
              {tickets.map((ticket) => (
                <li
                  key={ticket.id}
                  className="ticket-item"
                  onClick={() => {
                    setSelectedTicket(ticket);
                    loadReplies(ticket.id);
                  }}
                >
                  <strong>{ticket.subject}</strong>
                  <div className="ticket-meta">
                    <span>Status: {ticket.status}</span>
                    <span>Priority: {ticket.priority}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
<div className="customer-right">

  {/* HEADER (like Agent dashboard) */}
  <div className="agent-header">
    <h2>Create Ticket</h2>
    <button className="customer-logout" onClick={handleLogout}>
      Logout
    </button>
  </div>

  {!selectedTicket ? (
    <>
      <form onSubmit={handleCreateTicket} className="ticket-form">
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          required
          className="ticket-input"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="5"
          placeholder="Description"
          required
          className="ticket-textarea"
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="ticket-button" disabled={loading}>
          {loading ? "Submitting..." : "Submit Ticket"}
        </button>
      </form>
    </>
  ) : (

          <>
            <button
              onClick={() => setSelectedTicket(null)}
              className="back-btn"
            >
              ← Back
            </button>

            <h2>{selectedTicket.subject}</h2>

            <div className="chat-box">
              {replies.map((r, idx) => (
                <div key={idx}>
                  <strong>{r.agent_id ? "Agent" : "You"}:</strong>
                  <p>{r.message}</p>
                </div>
              ))}
            </div>

            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              rows="3"
              className="ticket-textarea"
            />

            <button onClick={sendReply} className="ticket-button">
              Send Reply
            </button>
          </>
        )}
      </div>
    </div>
  );
}
