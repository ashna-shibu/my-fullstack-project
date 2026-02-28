// import { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { useNavigate, Outlet, useLocation } from "react-router-dom";

// export default function AdminDashboard() {
//   const navigate = useNavigate();
//   const location = useLocation(); // ✅ detect route

//   const [stats, setStats] = useState({
//     users: 0,
//     agents: 0,
//     tickets: 0,
//     open: 0,
//     closed: 0,
//     pending: 0,
//   });

//   useEffect(() => {
//     loadStats();
//   }, []);

//   const loadStats = async () => {
//     try {
//       const ticketsRes = await api.get("/admin/tickets");
//       const usersRes = await api.get("/admin/users");

//       const tickets = ticketsRes.data;
//       const users = usersRes.data;

//       setStats({
//         users: users.length,
//         agents: users.filter(u => u.role === "agent").length,
//         tickets: tickets.length,
//         open: tickets.filter(t => t.status === "OPEN").length,
//         closed: tickets.filter(t => t.status === "CLOSED").length,
//         pending: tickets.filter(t => t.status === "IN_PROGRESS").length,
//       });
//     } catch (err) {
//       console.error("Failed to load admin stats");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   const isDashboard = location.pathname === "/admin";

//   return (
//     <div style={styles.page}>
//       {/* LEFT SIDEBAR */}
//       <div style={styles.sidebar}>
//         <h2 style={styles.logo}>🛡 Admin</h2>

//         <nav style={styles.nav}>
//           <button style={styles.navBtn} onClick={() => navigate("/admin")}>
//             📊 Dashboard
//           </button>

//           <button style={styles.navBtn} onClick={() => navigate("/admin/users")}>
//             👥 Users
//           </button>

//           <button style={styles.navBtn} onClick={() => navigate("/admin/agents")}>
//             🧑‍💼 Agents
//           </button>

//           <button style={styles.navBtn} onClick={() => navigate("/admin/kb")}>
//             📚 Knowledge Base
//           </button>

//           <button style={styles.navBtn} onClick={() => navigate("/admin/faqs")}>
//             ❓ FAQs
//           </button>
//         </nav>

//         <button onClick={handleLogout} style={styles.logout}>
//           🚪 Logout
//         </button>
//       </div>

//       {/* RIGHT CONTENT */}
//       <div style={styles.content}>
//   <Outlet />

//   {window.location.pathname === "/admin" && (
//     <>
//       <h1>Admin Dashboard</h1>

//       <div style={styles.stats}>
//         <Stat title="Total Users" value={stats.users} />
//         <Stat title="Agents" value={stats.agents} />
//         <Stat title="Tickets" value={stats.tickets} />
//         <Stat title="Open" value={stats.open} />
//         <Stat title="Closed" value={stats.closed} />
//         <Stat title="Pending" value={stats.pending} />
//       </div>

//       <div style={styles.placeholder}>
//         📈 Analytics, charts & reports will appear here
//       </div>
//     </>
//   )}
// </div>
//     </div>
//   );
// }

// function Stat({ title, value }) {
//   return (
//     <div style={styles.statCard}>
//       <p>{title}</p>
//       <h2>{value}</h2>
//     </div>
//   );
// }

// const styles = {
//   page: { display: "flex", height: "100vh", background: "#f4f6f8" },
//   sidebar: {
//     width: 260,
//     background: "#1e293b",
//     color: "#fff",
//     padding: 20,
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "space-between",
//   },
//   logo: { marginBottom: 30 },
//   nav: { display: "flex", flexDirection: "column", gap: 10 },
//   navBtn: {
//     background: "transparent",
//     border: "none",
//     color: "#fff",
//     textAlign: "left",
//     padding: "10px 12px",
//     cursor: "pointer",
//     borderRadius: 6,
//   },
//   logout: {
//     marginTop: 20,
//     padding: "10px",
//     background: "#ef4444",
//     border: "none",
//     borderRadius: 6,
//     color: "#fff",
//     cursor: "pointer",
//   },
//   content: { flex: 1, padding: 30, overflowY: "auto" },
//   stats: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
//     gap: 20,
//     marginTop: 20,
//   },
//   statCard: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 10,
//     textAlign: "center",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
//   },
//   placeholder: {
//     marginTop: 40,
//     padding: 40,
//     border: "2px dashed #cbd5e1",
//     borderRadius: 10,
//     color: "#64748b",
//     textAlign: "center",
//   },
// };


import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import "../../styles/admin.css"; // common css

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [stats, setStats] = useState({
    users: 0,
    agents: 0,
    tickets: 0,
    open: 0,
    closed: 0,
    pending: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const ticketsRes = await api.get("/admin/tickets");
      const usersRes = await api.get("/admin/users");

      const tickets = ticketsRes.data;
      const users = usersRes.data;

      setStats({
        users: users.length,
        agents: users.filter((u) => u.role === "agent").length,
        tickets: tickets.length,
        open: tickets.filter((t) => t.status === "OPEN").length,
        closed: tickets.filter((t) => t.status === "CLOSED").length,
        pending: tickets.filter((t) => t.status === "IN_PROGRESS").length,
      });
    } catch {
      console.error("Failed to load admin stats");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="admin-page">
      {/* SIDEBAR */}
      <div className="admin-sidebar">
        <h2 className="admin-logo">🛡 Admin</h2>

        <nav className="admin-nav">
          <button onClick={() => navigate("/admin")}>📊 Dashboard</button>
          <button onClick={() => navigate("/admin/users")}>👥 Users</button>
          <button onClick={() => navigate("/admin/agents")}>🧑‍💼 Agents</button>
          <button onClick={() => navigate("/admin/kb")}>📚 Knowledge Base</button>
          <button onClick={() => navigate("/admin/faqs")}>❓ FAQs</button>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="admin-content">
        <Outlet />

        {location.pathname === "/admin" && (
          <>
            <h1>Admin Dashboard</h1>

            <div className="stats-grid">
              <Stat title="Total Users" value={stats.users} />
              <Stat title="Agents" value={stats.agents} />
              <Stat title="Tickets" value={stats.tickets} />
              <Stat title="Open" value={stats.open} />
              <Stat title="Closed" value={stats.closed} />
              <Stat title="Pending" value={stats.pending} />
            </div>

            <div className="analytics-placeholder">
              📈 Analytics, charts & reports will appear here
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}
