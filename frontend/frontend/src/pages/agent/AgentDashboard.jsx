// import { useEffect, useState } from "react";
// import api from "../../api/axios";
// import "../../styles/agent.css"; // common css



// export default function AgentDashboard() {
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [replies, setReplies] = useState([]);
//   const [summaries, setSummaries] = useState([]);
//   const [reply, setReply] = useState("");

//   useEffect(() => {
//     loadQueue();
//   }, []);

//   const loadQueue = async () => {
//     const res = await api.get("/agent/queue");
//     setTickets(res.data);
//   };

//   const openTicket = async (ticket) => {
//     setSelectedTicket(ticket);

//     const repliesRes = await api.get(
//       `/agent/ticket/${ticket.id}/replies`
//     );
//     setReplies(repliesRes.data);

//     const summaryRes = await api.get(
//       `/agent/ticket/${ticket.id}/summaries`
//     );
//     setSummaries(summaryRes.data);
//   };

//   const sendReply = async () => {
//     if (!reply.trim()) return;

//     await api.post(`/agent/ticket/${selectedTicket.id}/reply`, {
//       message: reply,
//     });

//     setReply("");
//     openTicket(selectedTicket);
//     loadQueue();
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   const openCount = tickets.filter(t => t.status === "OPEN").length;
//   const closedCount = tickets.filter(t => t.status === "CLOSED").length;
//   const pendingCount = tickets.filter(t => t.status === "IN_PROGRESS").length;

//   return (
//     <div style={styles.page}>
//       {/* LEFT PANEL */}
//       <div style={styles.left}>
//         <h3>🎧 Queue</h3>
//         <p>{tickets.length} tickets waiting</p>

//         {tickets.map(ticket => (
//           <div
//             key={ticket.id}
//             style={{
//               ...styles.ticketCard,
//               borderLeft: `6px solid ${
//                 ticket.priority === "HIGH" ? "#e53935" :
//                 ticket.priority === "MEDIUM" ? "#fb8c00" : "#43a047"
//               }`
//             }}
//             onClick={() => openTicket(ticket)}
//           >
//             <strong>{ticket.subject}</strong>
//             <div style={styles.meta}>
//               <span>{ticket.priority}</span>
//               <span>{ticket.status}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* RIGHT PANEL */}
//       <div style={styles.right}>
//         {/* HEADER WITH LOGOUT */}
//         <div style={styles.header}>
//           <h2>Agent Dashboard</h2>
//           <button onClick={handleLogout} style={styles.logoutBtn}>
//             Logout
//           </button>
//         </div>

//         {!selectedTicket ? (
//           <>
//             <div style={styles.stats}>
//               <div style={styles.statBox}>Open<br /><b>{openCount}</b></div>
//               <div style={styles.statBox}>Closed<br /><b>{closedCount}</b></div>
//               <div style={styles.statBox}>Pending<br /><b>{pendingCount}</b></div>
//             </div>

//             <div style={styles.placeholder}>
//               📊 Ticket trends & category charts
//             </div>
//           </>
//         ) : (
//           <>
//             <button onClick={() => setSelectedTicket(null)}>
//               ← Back to Dashboard
//             </button>

//             <h2>{selectedTicket.subject}</h2>
//             <p><b>Status:</b> {selectedTicket.status}</p>
//             <p><b>Priority:</b> {selectedTicket.priority}</p>
//             <p><b>Type:</b> {selectedTicket.request_type}</p>

//             <hr />

//             <h3>📄 Uploaded File Summary</h3>
//             {summaries.length === 0 ? (
//               <p>No files uploaded</p>
//             ) : summaries.map((s, i) => (
//               <div key={i} style={styles.summary}>
//                 <b>{s.filename}</b>
//                 <p>{s.summary}</p>
//               </div>
//             ))}

//             <hr />

//             <h3>💬 Conversation</h3>
//             <div style={styles.chat}>
//               {replies.length === 0 ? (
//                 <p>No replies yet</p>
//               ) : replies.map((r, i) => (
//                 <div key={i} style={styles.msg}>
//                   <b>{r.agent_id ? "Agent" : "Customer"}:</b> {r.message}
//                 </div>
//               ))}
//             </div>

//             {selectedTicket.status !== "CLOSED" && (
//               <>
//                 <textarea
//                   value={reply}
//                   onChange={e => setReply(e.target.value)}
//                   placeholder="Type your reply..."
//                   style={styles.textarea}
//                 />
//                 <button onClick={sendReply} style={styles.send}>
//                   Send Reply
//                 </button>
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles = {
//   page: { display: "flex", height: "100vh" },
//   left: {
//     width: 480,
//     padding: 20,
//     borderRight: "1px solid #ddd",
//     overflowY: "auto"
//   },
//   right: {
//     flex: 1,
//     padding: 30,
//     overflowY: "auto"
//   },

//   /* 🔹 NEW */
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 20
//   },
//   logoutBtn: {
//     padding: "8px 16px",
//     background: "#e53935",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//     cursor: "pointer",
//     fontWeight: "bold"
//   },

//   ticketCard: {
//     padding: 12,
//     marginBottom: 10,
//     border: "1px solid #ddd",
//     borderRadius: 6,
//     cursor: "pointer",
//     background: "#fff"
//   },
//   meta: {
//     fontSize: 12,
//     display: "flex",
//     gap: 8,
//     color: "#666"
//   },
//   stats: {
//     display: "flex",
//     gap: 20,
//     marginTop: 20
//   },
//   statBox: {
//     padding: 20,
//     background: "#f5f5f5",
//     borderRadius: 8,
//     width: 120,
//     textAlign: "center"
//   },
//   placeholder: {
//     marginTop: 40,
//     padding: 40,
//     border: "1px dashed #bbb",
//     borderRadius: 8,
//     color: "#777"
//   },
//   summary: {
//     background: "#f1f5f9",
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 10
//   },
//   chat: {
//     background: "#fff",
//     padding: 10,
//     borderRadius: 6,
//     maxHeight: 250,
//     overflowY: "auto"
//   },
//   msg: {
//     marginBottom: 8
//   },
//   textarea: {
//     width: "100%",
//     marginTop: 10,
//     padding: 10
//   },
//   send: {
//     marginTop: 10,
//     padding: "10px 20px",
//     background: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6
//   }
// };


// import { useEffect, useState } from "react";
// import api from "../../api/axios";
// import "../../styles/agent.css";

// export default function AgentDashboard() {
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [replies, setReplies] = useState([]);
//   const [summaries, setSummaries] = useState([]);
//   const [reply, setReply] = useState("");

//   useEffect(() => {
//     loadQueue();
//   }, []);

//   const loadQueue = async () => {
//     const res = await api.get("/agent/queue");
//     setTickets(res.data);
//   };

//   const openTicket = async (ticket) => {
//     setSelectedTicket(ticket);

//     const repliesRes = await api.get(
//       `/agent/ticket/${ticket.id}/replies`
//     );
//     setReplies(repliesRes.data);

//     const summaryRes = await api.get(
//       `/agent/ticket/${ticket.id}/summaries`
//     );
//     setSummaries(summaryRes.data);
//   };

//   const sendReply = async () => {
//     if (!reply.trim()) return;

//     await api.post(`/agent/ticket/${selectedTicket.id}/reply`, {
//       message: reply,
//     });

//     setReply("");
//     openTicket(selectedTicket);
//     loadQueue();
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   const openCount = tickets.filter(t => t.status === "OPEN").length;
//   const closedCount = tickets.filter(t => t.status === "CLOSED").length;
//   const pendingCount = tickets.filter(t => t.status === "IN_PROGRESS").length;

//   return (
//     <div className="agent-page">
//       {/* LEFT PANEL */}
//       <div className="agent-left">
//         <h3>🎧 Queue</h3>
//         <p className="queue-count">{tickets.length} tickets waiting</p>

//         {tickets.map(ticket => (
//           <div
//             key={ticket.id}
//             className="ticket-card"
//             style={{
//               borderLeft: `6px solid ${
//                 ticket.priority === "HIGH" ? "#e53935" :
//                 ticket.priority === "MEDIUM" ? "#fb8c00" : "#43a047"
//               }`
//             }}
//             onClick={() => openTicket(ticket)}
//           >
//             <strong>{ticket.subject}</strong>
//             <div className="ticket-meta">
//               <span>{ticket.priority}</span>
//               <span>{ticket.status}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* RIGHT PANEL */}
//       <div className="agent-right">
//         {/* HEADER */}
//         <div className="agent-header">
//           <h2>Agent Dashboard</h2>
//           <button onClick={handleLogout} className="logout-btn">
//             Logout
//           </button>
//         </div>

//         {!selectedTicket ? (
//           <>
//             <div className="agent-stats">
//               <div className="stat-box">
//                 Open<br /><b>{openCount}</b>
//               </div>
//               <div className="stat-box">
//                 Closed<br /><b>{closedCount}</b>
//               </div>
//               <div className="stat-box">
//                 Pending<br /><b>{pendingCount}</b>
//               </div>
//             </div>

//             <div className="placeholder-card">
//               📊 Ticket trends & category charts
//             </div>
//           </>
//         ) : (
//           <>
//             <button onClick={() => setSelectedTicket(null)}>
//               ← Back to Dashboard
//             </button>

//             <h2>{selectedTicket.subject}</h2>
//             <p><b>Status:</b> {selectedTicket.status}</p>
//             <p><b>Priority:</b> {selectedTicket.priority}</p>
//             <p><b>Type:</b> {selectedTicket.request_type}</p>

//             <hr />

//             <h3>📄 Uploaded File Summary</h3>
//             {summaries.length === 0 ? (
//               <p>No files uploaded</p>
//             ) : summaries.map((s, i) => (
//               <div key={i} className="summary-card">
//                 <b>{s.filename}</b>
//                 <p>{s.summary}</p>
//               </div>
//             ))}

//             <hr />

//             <h3>💬 Conversation</h3>
//             <div className="chat-box">
//               {replies.length === 0 ? (
//                 <p>No replies yet</p>
//               ) : replies.map((r, i) => (
//                 <div key={i} className="chat-msg">
//                   <b>{r.agent_id ? "Agent" : "Customer"}:</b> {r.message}
//                 </div>
//               ))}
//             </div>

//             {selectedTicket.status !== "CLOSED" && (
//               <>
//                 <textarea
//                   value={reply}
//                   onChange={e => setReply(e.target.value)}
//                   placeholder="Type your reply..."
//                   className="reply-textarea"
//                 />
//                 <button onClick={sendReply} className="send-btn">
//                   Send Reply
//                 </button>
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/agent.css";

export default function AgentDashboard() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replies, setReplies] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [reply, setReply] = useState("");

  useEffect(() => {
    loadQueue();
  }, []);

  const loadQueue = async () => {
    const res = await api.get("/agent/queue");
    setTickets(res.data);
  };

  const openTicket = async (ticket) => {
    setSelectedTicket(ticket);

    const repliesRes = await api.get(`/agent/ticket/${ticket.id}/replies`);
    setReplies(repliesRes.data);

    const summaryRes = await api.get(`/agent/ticket/${ticket.id}/summaries`);
    setSummaries(summaryRes.data);
  };

  const sendReply = async () => {
    if (!reply.trim()) return;

    await api.post(`/agent/ticket/${selectedTicket.id}/reply`, {
      message: reply,
    });

    setReply("");
    openTicket(selectedTicket);
    loadQueue();
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const openCount = tickets.filter(t => t.status === "OPEN").length;
  const closedCount = tickets.filter(t => t.status === "CLOSED").length;
  const pendingCount = tickets.filter(t => t.status === "IN_PROGRESS").length;

  return (
    <div className="agent-page">
      {/* LEFT PANEL */}
      <div className="agent-left">
        <h3>🎧 Queue</h3>
        <p className="queue-count">{tickets.length} tickets waiting</p>

        {tickets.map(ticket => (
          <div
            key={ticket.id}
            className="ticket-card"
            style={{
              borderLeft: `6px solid ${
                ticket.priority === "HIGH" ? "#e53935" :
                ticket.priority === "MEDIUM" ? "#fb8c00" : "#43a047"
              }`
            }}
            onClick={() => openTicket(ticket)}
          >
            <strong>{ticket.subject}</strong>
            <div className="ticket-meta">
              <span>{ticket.priority}</span>
              <span>{ticket.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT PANEL */}
      <div className="agent-right">
        <div className="agent-header">
          <h2>Agent Dashboard</h2>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>

        {!selectedTicket ? (
          <>
            <div className="agent-stats">
              <div className="stat-box">
                Open<br /><b>{openCount}</b>
              </div>
              <div className="stat-box">
                Closed<br /><b>{closedCount}</b>
              </div>
              <div className="stat-box">
                Pending<br /><b>{pendingCount}</b>
              </div>
            </div>

            <div className="placeholder-card">
              📊 Ticket trends & category charts
            </div>
          </>
        ) : (
          <>
            <button 
              className="back-btn"
              onClick={() => setSelectedTicket(null)}>
              ← Back to Dashboard
            </button>

            {/* Ticket details block */}
            <div className="ticket-details">
              <h2>{selectedTicket.subject}</h2>
              <p><b>Status:</b> {selectedTicket.status}</p>
              <p><b>Priority:</b> {selectedTicket.priority}</p>
              <p><b>Type:</b> {selectedTicket.request_type}</p>
            </div>

            <div className="section-divider"></div>

            {/* FILE SUMMARY */}
            <h3>📄 Uploaded File Summary</h3>
            {summaries.length === 0 ? (
              <p>No files uploaded</p>
            ) : summaries.map((s, i) => (
              <div key={i} className="summary-card">
                <b>{s.filename}</b>
                <p>{s.summary}</p>
              </div>
            ))}

            <div className="section-divider"></div>

            {/* CONVERSATION */}
            <h3>💬 Conversation</h3>
            <div className="chat-box">
              {replies.length === 0 ? (
                <p>No replies yet</p>
              ) : replies.map((r, i) => (
                <div key={i} className="chat-msg">
                  <b>{r.agent_id ? "Agent" : "Customer"}:</b> {r.message}
                </div>
              ))}
            </div>

            {/* REPLY */}
            {selectedTicket.status !== "CLOSED" && (
              <div className="reply-area">
                <textarea
                  value={reply}
                  onChange={e => setReply(e.target.value)}
                  placeholder="Type your reply..."
                  className="reply-textarea"
                />
                <button onClick={sendReply} className="send-btn">
                  Send Reply
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
