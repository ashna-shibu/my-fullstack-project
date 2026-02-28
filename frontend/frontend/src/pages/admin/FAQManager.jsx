// import { useEffect, useState } from "react";
// import api from "../../api/axios";

// export default function FAQManager() {
//   const [faqs, setFaqs] = useState([]);
//   const [form, setForm] = useState({
//     question: "",
//     answer: "",
//   });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     loadFaqs();
//   }, []);

//   const loadFaqs = async () => {
//     try {
//       const res = await api.get("/faq");
//       setFaqs(res.data);
//     } catch (err) {
//       console.error("Failed to load FAQs");
//     }
//   };

//   const createFaq = async (e) => {
//     e.preventDefault();
//     if (!form.question || !form.answer) return;

//     try {
//       setLoading(true);

//       await api.post("/faq", {
//         question: form.question,
//         answer: form.answer,
//         category: "general"
//       });

//       setForm({ question: "", answer: "" });
//       loadFaqs();
//       alert("FAQ added successfully");
//     } catch (err) {
//       alert(err.response?.data?.detail || "Failed to add FAQ");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteFaq = async (id) => {
//     if (!window.confirm("Delete this FAQ?")) return;

//     try {
//       await api.delete(`/faq/${id}`);
//       loadFaqs();
//     } catch {
//       alert("Failed to delete FAQ");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1>FAQ Management</h1>

//       <div style={styles.card}>
//         <h3>Add New FAQ</h3>

//         <form onSubmit={createFaq} style={styles.form}>
//           <input
//             placeholder="Question"
//             value={form.question}
//             onChange={(e) =>
//               setForm({ ...form, question: e.target.value })
//             }
//             style={styles.input}
//           />

//           <textarea
//             placeholder="Answer"
//             value={form.answer}
//             onChange={(e) =>
//               setForm({ ...form, answer: e.target.value })
//             }
//             style={styles.textarea}
//           />

//           <button style={styles.button} disabled={loading}>
//             {loading ? "Adding..." : "Add FAQ"}
//           </button>
//         </form>
//       </div>

//       <div style={styles.card}>
//         <h3>Existing FAQs</h3>

//         {faqs.length === 0 ? (
//           <p>No FAQs available.</p>
//         ) : (
//           <table style={styles.table}>
//             <tbody>
//               {faqs.map((faq) => (
//                 <tr key={faq.id}>
//                   <td>{faq.question}</td>
//                   <td>{faq.answer}</td>
//                   <td>
//                     <button
//                       onClick={() => deleteFaq(faq.id)}
//                       style={styles.deleteBtn}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// const styles = { page:{padding:30}, card:{background:"#fff",padding:20,borderRadius:10,marginBottom:30,boxShadow:"0 2px 6px rgba(0,0,0,0.05)"}, form:{display:"flex",flexDirection:"column",gap:10,marginTop:10}, input:{padding:10,borderRadius:6,border:"1px solid #ccc"}, textarea:{padding:10,minHeight:80,borderRadius:6,border:"1px solid #ccc"}, button:{width:150,padding:"10px",background:"#16a34a",color:"#fff",border:"none",borderRadius:6,cursor:"pointer"}, table:{width:"100%",borderCollapse:"collapse"}, deleteBtn:{padding:"6px 12px",background:"#dc2626",color:"#fff",border:"none",borderRadius:4,cursor:"pointer"} };



import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/admin.css";

export default function FAQManager() {
  const [faqs, setFaqs] = useState([]);
  const [form, setForm] = useState({
    question: "",
    answer: "",
    category: "IT",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    try {
      const res = await api.get("/faq");
      setFaqs(res.data);
    } catch (err) {
      console.error("Failed to load FAQs");
    }
  };

  const createFaq = async (e) => {
    e.preventDefault();
    if (!form.question || !form.answer) return;

    try {
      setLoading(true);

      await api.post("/faq", form);

      setForm({
        question: "",
        answer: "",
        category: "IT",
      });

      loadFaqs();
      alert("FAQ added successfully");
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to add FAQ");
    } finally {
      setLoading(false);
    }
  };

  const deleteFaq = async (id) => {
    if (!window.confirm("Delete this FAQ?")) return;

    try {
      await api.delete(`/faq/${id}`);
      loadFaqs();
    } catch {
      alert("Failed to delete FAQ");
    }
  };

  return (
    <div className="admin-page">
      <h1>FAQ Management</h1>

      <div className="admin-card">
        <h3>Add New FAQ</h3>

        <form onSubmit={createFaq} className="admin-form">
          <input
            placeholder="Question"
            value={form.question}
            onChange={(e) =>
              setForm({ ...form, question: e.target.value })
            }
            className="admin-input"
          />

          <textarea
            placeholder="Answer"
            value={form.answer}
            onChange={(e) =>
              setForm({ ...form, answer: e.target.value })
            }
            className="admin-textarea"
          />

          {/* Category Dropdown */}
          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="admin-input"
          >
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Facilities">Facilities</option>
            <option value="Admin">Admin</option>
          </select>

          <button className="admin-button" disabled={loading}>
            {loading ? "Adding..." : "Add FAQ"}
          </button>
        </form>
      </div>

      <div className="admin-card">
        <h3>Existing FAQs</h3>

        {faqs.length === 0 ? (
          <p>No FAQs available.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {faqs.map((faq) => (
                <tr key={faq.id}>
                  <td>{faq.question}</td>
                  <td>{faq.answer}</td>
                  <td>{faq.category}</td>
                  <td>
                    <button
                      onClick={() => deleteFaq(faq.id)}
                      className="delete-btn"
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
