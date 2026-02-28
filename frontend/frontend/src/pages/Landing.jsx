// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Landing() {
//   const navigate = useNavigate();

//   const [faqQuery, setFaqQuery] = useState("");
//   const [kbQuery, setKbQuery] = useState("");

//   const [faqAnswer, setFaqAnswer] = useState("");
//   const [kbAnswer, setKbAnswer] = useState("");

//   const searchFAQ = async () => {
//     try {
//       const res = await api.get(`/faq/search?query=${faqQuery}`);
//       setFaqAnswer(res.data.answer);
//     } catch {
//       alert("FAQ search failed");
//     }
//   };

//   const searchKB = async () => {
//     try {
//       const res = await api.post(`/kb/search?query=${kbQuery}`);
//       setKbAnswer(res.data.answer);
//     } catch {
//       alert("KB search failed");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.title}>Support Portal</h1>

//       <div style={styles.grid}>
//         {/* FAQ */}
//         <div style={styles.card}>
//           <h2>Search FAQs</h2>

//           <input
//             placeholder="Ask a question..."
//             value={faqQuery}
//             onChange={(e) => setFaqQuery(e.target.value)}
//             style={styles.input}
//           />

//           <button style={styles.button} onClick={searchFAQ}>
//             Search FAQ
//           </button>

//           {faqAnswer && <p style={styles.answer}>{faqAnswer}</p>}
//         </div>

//         {/* KB */}
//         <div style={styles.card}>
//           <h2>Search Knowledge Base (RAG)</h2>

//           <input
//             placeholder="Search knowledge base..."
//             value={kbQuery}
//             onChange={(e) => setKbQuery(e.target.value)}
//             style={styles.input}
//           />

//           <button style={styles.button} onClick={searchKB}>
//             Search KB
//           </button>

//           {kbAnswer && <p style={styles.answer}>{kbAnswer}</p>}
//         </div>
//       </div>

//       <button style={styles.contactBtn} onClick={() => navigate("/login")}>
//         Still cannot find the answer? Contact Agent
//       </button>
//     </div>
//   );
// }

// const styles = {
//   page: { padding: 40, background: "#f4f6f8", minHeight: "100vh" },
//   title: { textAlign: "center", marginBottom: 40 },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: 30,
//   },

//   card: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 12,
//     boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
//   },

//   input: {
//     width: "100%",
//     padding: 10,
//     marginTop: 10,
//     marginBottom: 10,
//     borderRadius: 6,
//     border: "1px solid #ccc",
//   },

//   button: {
//     padding: "8px 16px",
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//     cursor: "pointer",
//   },

//   contactBtn: {
//     marginTop: 40,
//     width: "100%",
//     padding: 14,
//     background: "#16a34a",
//     color: "#fff",
//     border: "none",
//     borderRadius: 10,
//     fontSize: 16,
//     cursor: "pointer",
//   },

//   answer: { marginTop: 10 },
// };


import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

export default function Landing() {
  const navigate = useNavigate();

  const [faqQuery, setFaqQuery] = useState("");
  const [kbQuery, setKbQuery] = useState("");

  const [faqAnswer, setFaqAnswer] = useState("");
  const [kbAnswer, setKbAnswer] = useState("");

  const searchFAQ = async () => {
  try {
    const res = await api.get("/faq/search", {
      params: { query: faqQuery },
    });

    if (res.data.length > 0) {
      setFaqAnswer(res.data[0].answer);
    } else {
      setFaqAnswer("No FAQ found.");
    }
  } catch {
    alert("FAQ search failed");
  }
};


  const searchKB = async () => {
    try {
      const res = await api.post(`/kb/search?query=${kbQuery}`);
      setKbAnswer(res.data.answer);
    } catch {
      alert("KB search failed");
    }
  };

  return (
    <div className="landing-page">
      <h1 className="landing-title">Support Portal</h1>

      <div className="landing-grid">
        <div className="landing-card">
          <h2>Search FAQs</h2>

          <input
            placeholder="Ask a question..."
            value={faqQuery}
            onChange={(e) => setFaqQuery(e.target.value)}
            className="landing-input"
          />

          <button className="landing-btn" onClick={searchFAQ}>
            Search FAQ
          </button>

          {faqAnswer && (
            <p className="landing-answer">{faqAnswer}</p>
          )}
        </div>

        <div className="landing-card">
          <h2>Search Knowledge Base </h2>

          <input
            placeholder="Search knowledge base..."
            value={kbQuery}
            onChange={(e) => setKbQuery(e.target.value)}
            className="landing-input"
          />

          <button className="landing-btn" onClick={searchKB}>
            Search KB
          </button>

          {kbAnswer && (
            <p className="landing-answer">{kbAnswer}</p>
          )}
        </div>
      </div>

      <button
        className="contact-agent-btn"
        onClick={() => navigate("/login")}
      >
        Still cannot find the answer? Contact Agent
      </button>
    </div>
  );
}
