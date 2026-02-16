import React, { useEffect, useState } from "react";
import { collection, addDoc, getDocs, getFirestore } from "firebase/firestore";
import { app} from "../Firebase";


const db = getFirestore(app);
export default function Database1() {

  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [born, setBorn] = useState("");
  const [users, setUsers] = useState([]);

  const sendData = async () => {
    try {
      const docRef = await addDoc(collection(db, "users"), {
        first,
        last,
        born: Number(born),
      });

      alert("Document written with ID: " + docRef.id);
      fetchData();

      setFirst("");
      setLast("");
      setBorn("");
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUsers(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add User</h2>

        <input
          style={styles.input}
          type="text"
          placeholder="First Name"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="Last Name"
          value={last}
          onChange={(e) => setLast(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Born Year"
          value={born}
          onChange={(e) => setBorn(e.target.value)}
        />

        <button style={styles.button} onClick={sendData}>
          Save User
        </button>
      </div>

      <div style={styles.listCard}>
        <h3 style={styles.listTitle}>Users List</h3>

        {users.length === 0 && (
          <p style={styles.empty}>No users added yet</p>
        )}

        {users.map((user) => (
          <div key={user.id} style={styles.userRow}>
            <div>
              <strong>{user.first} {user.last}</strong>
              <p style={styles.year}>Born: {user.born}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "20px",
    padding: "40px",
    flexWrap: "wrap",
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  title: {
    marginBottom: "15px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
  },
  listCard: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  listTitle: {
    marginBottom: "15px",
    textAlign: "center",
  },
  userRow: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  year: {
    margin: 0,
    fontSize: "13px",
    color: "#666",
  },
  empty: {
    textAlign: "center",
    color: "#999",
  },
};