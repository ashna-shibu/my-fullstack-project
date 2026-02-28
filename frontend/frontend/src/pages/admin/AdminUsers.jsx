// import { useEffect, useState } from "react";
// import api from "../../api/axios";

// export default function AdminUsers() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [editingUser, setEditingUser] = useState(null);

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     try {
//       const res = await api.get("/admin/users");
//       setUsers(res.data);
//     } catch {
//       console.error("Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const makeAgent = async (user) => {
//     await api.put(`/admin/user/${user.id}/role`, { role: "agent" });
//     loadUsers();
//   };

//   const deleteUser = async (id) => {
//     if (!window.confirm("Delete this user?")) return;
//     await api.delete(`/admin/user/${id}`);
//     loadUsers();
//   };

//   const startEdit = (user) => {
//     setEditingUser(user);
//     setForm({ name: user.name, email: user.email, password: "" });
//   };

//   const cancelEdit = () => {
//     setEditingUser(null);
//     setForm({ name: "", email: "", password: "" });
//   };

//   const updateUser = async (e) => {
//     e.preventDefault();

//     await api.put(`/admin/user/${editingUser.id}`, {
//       name: form.name,
//       email: form.email,
//       password: "dummy",
//       role: editingUser.role,
//     });

//     cancelEdit();
//     loadUsers();
//   };

//   const createCustomer = async (e) => {
//     e.preventDefault();

//     await api.post("/admin/register-user", {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       role: "customer",
//     });

//     setForm({ name: "", email: "", password: "" });
//     loadUsers();
//   };

//   return (
//     <div style={styles.page}>
//       <h1>👥 User Management</h1>

//       {/* FORM */}
//       <div style={styles.card}>
//         <h3>{editingUser ? "Edit User" : "Create Customer"}</h3>

//         <form
//           onSubmit={editingUser ? updateUser : createCustomer}
//           style={styles.form}
//         >
//           <input
//             placeholder="Name"
//             value={form.name}
//             onChange={(e) =>
//               setForm({ ...form, name: e.target.value })
//             }
//             style={styles.input}
//           />

//           <input
//             placeholder="Email"
//             value={form.email}
//             onChange={(e) =>
//               setForm({ ...form, email: e.target.value })
//             }
//             style={styles.input}
//           />

//           {!editingUser && (
//             <input
//               placeholder="Password"
//               type="password"
//               value={form.password}
//               onChange={(e) =>
//                 setForm({ ...form, password: e.target.value })
//               }
//               style={styles.input}
//             />
//           )}

//           <button style={styles.createBtn}>
//             {editingUser ? "Update User" : "Create Customer"}
//           </button>

//           {editingUser && (
//             <button
//               type="button"
//               onClick={cancelEdit}
//               style={styles.cancelBtn}
//             >
//               Cancel
//             </button>
//           )}
//         </form>
//       </div>

//       {/* TABLE */}
//       {loading ? (
//         <p>Loading users...</p>
//       ) : (
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Role</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((u) => (
//               <tr key={u.id}>
//                 <td>{u.name}</td>
//                 <td>{u.email}</td>
//                 <td>{u.role}</td>
//                 <td>Active</td>
//                 <td style={styles.actions}>
//                   <button
//                     onClick={() => startEdit(u)}
//                     style={styles.editBtn}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     onClick={() => deleteUser(u.id)}
//                     style={styles.deleteBtn}
//                   >
//                     Delete
//                   </button>

//                   {u.role === "customer" && (
//                     <button
//                       onClick={() => makeAgent(u)}
//                       style={styles.agentBtn}
//                     >
//                       Make Agent
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// const styles = {
//   page: { padding: 30 },
//   card: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 10,
//     marginBottom: 20,
//     boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
//   },
//   form: { display: "flex", gap: 10, flexWrap: "wrap" },
//   input: { padding: 10, borderRadius: 6, border: "1px solid #ccc" },

//   createBtn: {
//     padding: "8px 16px",
//     background: "#16a34a",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//     cursor: "pointer",
//   },

//   cancelBtn: {
//     padding: "8px 16px",
//     background: "#64748b",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//     cursor: "pointer",
//   },

//   table: { width: "100%", marginTop: 20 },
//   actions: { display: "flex", gap: 10 },

//   editBtn: {
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: 6,
//     background: "#2563eb",
//     color: "#fff",
//     cursor: "pointer",
//   },

//   deleteBtn: {
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: 6,
//     background: "#ef4444",
//     color: "#fff",
//     cursor: "pointer",
//   },

//   agentBtn: {
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: 6,
//     background: "#0ea5e9",
//     color: "#fff",
//     cursor: "pointer",
//   },
// };


import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/admin.css"; // ← common CSS file

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch {
      console.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const makeAgent = async (user) => {
    await api.put(`/admin/user/${user.id}/role`, { role: "agent" });
    loadUsers();
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await api.delete(`/admin/user/${id}`);
    loadUsers();
  };

  const startEdit = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, password: "" });
  };

  const cancelEdit = () => {
    setEditingUser(null);
    setForm({ name: "", email: "", password: "" });
  };

  const updateUser = async (e) => {
    e.preventDefault();

    await api.put(`/admin/user/${editingUser.id}`, {
      name: form.name,
      email: form.email,
      password: "dummy",
      role: editingUser.role,
    });

    cancelEdit();
    loadUsers();
  };

  const createCustomer = async (e) => {
    e.preventDefault();

    await api.post("/admin/register-user", {
      name: form.name,
      email: form.email,
      password: form.password,
      role: "customer",
    });

    setForm({ name: "", email: "", password: "" });
    loadUsers();
  };

  return (
    <div className="admin-page">
      <h1>👥 User Management</h1>

      {/* FORM */}
      <div className="admin-card">
        <h3>{editingUser ? "Edit User" : "Create Customer"}</h3>

        <form
          onSubmit={editingUser ? updateUser : createCustomer}
          className="admin-form"
        >
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="admin-input"
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="admin-input"
          />

          {!editingUser && (
            <input
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="admin-input"
            />
          )}

          {/* UPDATED */}
          <button className="admin-button">
            {editingUser ? "Update User" : "Create Customer"}
          </button>

          {editingUser && (
            <button
              type="button"
              onClick={cancelEdit}
              className="admin-button"
              style={{ background: "#475569" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* TABLE */}
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <span className="status-active">Active</span>
                </td>
                <td>
                  <button
                    onClick={() => startEdit(u)}
                    className="action-btn edit"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteUser(u.id)}
                    className="action-btn delete"
                  >
                    Delete
                  </button>

                  {u.role === "customer" && (
                    <button
                      onClick={() => makeAgent(u)}
                      className="action-btn make-agent"
                    >
                      Make Agent
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
