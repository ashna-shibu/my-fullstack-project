// import { useEffect, useState } from "react";
// import api from "../../api/axios";

// export default function AgentManagement() {
//   const [agents, setAgents] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     loadAgents();
//   }, []);

//   // ======================
//   // Load agents
//   // ======================
//   const loadAgents = async () => {
//     try {
//       const res = await api.get("/admin/agents");
//       setAgents(res.data);
//     } catch (err) {
//       console.error("Failed to load agents");
//     }
//   };

//   // ======================
//   // Create agent
//   // ======================
//   const createAgent = async (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.password) return;

//     try {
//       setLoading(true);

//       await api.post("/admin/agents", {
//         name: form.name,
//         email: form.email,
//         password: form.password,
//       });

//       setForm({ name: "", email: "", password: "" });
//       loadAgents();
//       alert("Agent created successfully");
//     } catch (err) {
//       alert(err.response?.data?.detail || "Failed to create agent");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ======================
//   // DELETE AGENT (NEW)
//   // ======================
//   const deleteAgent = async (agentId) => {
//     if (!window.confirm("Delete this agent?")) return;

//     try {
//       await api.delete(`/admin/agent/${agentId}`);
//       loadAgents();
//       alert("Agent deleted successfully");
//     } catch {
//       alert("Failed to delete agent");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1>Agent Management</h1>

//       {/* CREATE AGENT */}
//       <div style={styles.card}>
//         <h3>Create New Agent</h3>

//         <form onSubmit={createAgent} style={styles.form}>
//           <input
//             placeholder="Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             style={styles.input}
//           />

//           <input
//             placeholder="Email"
//             type="email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             style={styles.input}
//           />

//           <input
//             placeholder="Password"
//             type="password"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             style={styles.input}
//           />

//           <button style={styles.button} disabled={loading}>
//             {loading ? "Creating..." : "Create Agent"}
//           </button>
//         </form>
//       </div>

//       {/* AGENT LIST */}
//       <div style={styles.card}>
//         <h3>Existing Agents</h3>

//         {agents.length === 0 ? (
//           <p>No agents found.</p>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {agents.map((agent) => (

//                 <tr key={agent.id}>
//                 <td>{agent.name}</td>
//                 <td>{agent.email}</td>
//                 <td>{agent.role}</td>
//                 <td>
//                   <button
//                   style={styles.deleteBtn}
//                   onClick={async () => {
//                     if (!window.confirm("Delete this agent?")) return;
//                       await api.delete(`/admin/agent/${agent.id}`);
//                         loadAgents();
//              }}
//                >
//                   Delete
//                   </button>
//                </td>
//     </tr>
//   ))}
//           </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles = {
//   page: {
//     padding: 30,
//   },
//   card: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 10,
//     marginBottom: 30,
//     boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
//   },
//   form: {
//     display: "flex",
//     gap: 10,
//     flexWrap: "wrap",
//     marginTop: 10,
//   },
//   input: {
//     padding: 10,
//     width: 250,
//     borderRadius: 6,
//     border: "1px solid #ccc",
//   },
//   button: {
//     padding: "10px 20px",
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//     cursor: "pointer",
//   },
//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//   },
  

//   deleteBtn: {
//   background: "#ef4444",
//   color: "#fff",
//   border: "none",
//   padding: "6px 12px",
//   borderRadius: 6,
//   cursor: "pointer",
// },

// };


import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/admin.css";

export default function AgentManagement() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      const res = await api.get("/admin/agents");
      setAgents(res.data);
    } catch (err) {
      console.error("Failed to load agents");
    }
  };

  const createAgent = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return;

    try {
      setLoading(true);

      await api.post("/admin/agents", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setForm({ name: "", email: "", password: "" });
      loadAgents();
      alert("Agent created successfully");
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to create agent");
    } finally {
      setLoading(false);
    }
  };

  const deleteAgent = async (agentId) => {
    if (!window.confirm("Delete this agent?")) return;

    try {
      await api.delete(`/admin/agent/${agentId}`);
      loadAgents();
      alert("Agent deleted successfully");
    } catch {
      alert("Failed to delete agent");
    }
  };

  return (
    <div className="admin-page">
      <h1>Agent Management</h1>

      {/* CREATE AGENT */}
      <div className="admin-card">
        <h3>Create New Agent</h3>

        <form onSubmit={createAgent} className="admin-form">
          <input
            className="admin-input"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="admin-input"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="admin-input"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="admin-button" disabled={loading}>
            {loading ? "Creating..." : "Create Agent"}
          </button>
        </form>
      </div>

      {/* AGENT LIST */}
      <div className="admin-card">
        <h3>Existing Agents</h3>

        {agents.length === 0 ? (
          <p>No agents found.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id}>
                  <td>{agent.name}</td>
                  <td>{agent.email}</td>
                  <td>{agent.role}</td>
                  <td>
                    <button
                      className="action-btn delete"
                      onClick={() => deleteAgent(agent.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
