// import { useState } from "react";
// import api from "../../api/axios";

// export default function KBManager() {
//   const [uploading, setUploading] = useState(false);
//   const [file, setFile] = useState(null);

//   const uploadKB = async (e) => {
//     e.preventDefault();
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setUploading(true);

//       await api.post("/kb/upload", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFile(null);
//       alert("Knowledge base updated successfully");
//     } catch {
//       alert("No readable text found in the PDF");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1>Knowledge Base (RAG)</h1>

//       <div style={styles.card}>
//         <h3>Upload Knowledge Document</h3>

//         <form onSubmit={uploadKB} style={styles.form}>
//           <input
//             type="file"
//             accept=".pdf"
//             onChange={(e) => setFile(e.target.files[0])}
//           />

//           <button style={styles.button} disabled={uploading}>
//             {uploading ? "Uploading..." : "Upload"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page:{padding:30},
//   card:{background:"#fff",padding:20,borderRadius:10,marginBottom:30,boxShadow:"0 2px 6px rgba(0,0,0,0.05)"},
//   form:{display:"flex",gap:10,alignItems:"center",marginTop:10},
//   button:{padding:"8px 16px",background:"#2563eb",color:"#fff",border:"none",borderRadius:6,cursor:"pointer"},
// };



// import { useEffect, useState } from "react";
// import api from "../../api/axios";

// export default function KBManager() {
//   const [uploading, setUploading] = useState(false);
//   const [file, setFile] = useState(null);
//   const [files, setFiles] = useState([]);

//   useEffect(() => {
//     loadFiles();
//   }, []);

//   const loadFiles = async () => {
//     const res = await api.get("/kb/files");
//     setFiles(res.data);
//   };

//   const uploadKB = async (e) => {
//     e.preventDefault();
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setUploading(true);

//       await api.post("/kb/upload", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFile(null);
//       loadFiles();
//       alert("Knowledge base updated");
//     } catch {
//       alert("Failed to upload file");
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteFile = async (id) => {
//     if (!window.confirm("Delete this file?")) return;
//     await api.delete(`/kb/files/${id}`);
//     loadFiles();
//   };

//   return (
//     <div style={styles.page}>
//       <h1>Knowledge Base (RAG)</h1>

//       <div style={styles.card}>
//         <h3>Upload Knowledge Document</h3>

//         <form onSubmit={uploadKB} style={styles.form}>
//           <input
//             type="file"
//             accept=".pdf"
//             onChange={(e) => setFile(e.target.files[0])}
//           />

//           <button style={styles.button} disabled={uploading}>
//             {uploading ? "Uploading..." : "Upload"}
//           </button>
//         </form>
//       </div>

//       <div style={styles.card}>
//         <h3>Uploaded Files</h3>

//         {files.length === 0 ? (
//           <p>No files uploaded.</p>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th>File Name</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {files.map((f) => (
//                 <tr key={f.id}>
//                   <td>{f.file_name}</td>
//                   <td>
//                     <button
//                       style={styles.deleteBtn}
//                       onClick={() => deleteFile(f.id)}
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

// const styles = {
//   page: { padding: 30 },
//   card: {
//     background: "#fff",
//     padding: 20,
//     borderRadius: 10,
//     marginBottom: 30,
//     boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
//   },
//   form: { display: "flex", gap: 10 },
//   button: {
//     padding: "8px 16px",
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     borderRadius: 6,
//   },
//   table: { width: "100%" },
//   deleteBtn: {
//     background: "#ef4444",
//     color: "#fff",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: 6,
//     cursor: "pointer",
//   },
// };



import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/admin.css";

export default function KBManager() {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const res = await api.get("/kb/files");
      setFiles(res.data);
    } catch (err) {
      console.error("Failed to load KB files");
    }
  };

  const uploadKB = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);

      await api.post("/kb/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFile(null);
      loadFiles();
      alert("Knowledge base updated");
    } catch {
      alert("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const deleteFile = async (id) => {
    if (!window.confirm("Delete this file?")) return;

    try {
      await api.delete(`/kb/files/${id}`);
      loadFiles();
    } catch {
      alert("Failed to delete file");
    }
  };

  return (
    <div className="page">
      <h1>Knowledge Base (RAG)</h1>

      <div className="card">
        <h3>Upload Knowledge Document</h3>

        <form onSubmit={uploadKB} className="form">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button className="button" disabled={uploading}>
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Uploaded Files</h3>

        {files.length === 0 ? (
          <p>No files uploaded.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f.id}>
                  <td>{f.file_name}</td>
                  <td>
                    <button
                      className="deleteBtn"
                      onClick={() => deleteFile(f.id)}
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
