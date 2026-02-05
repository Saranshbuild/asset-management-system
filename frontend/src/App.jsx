import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [assets, setAssets] = useState([]);
  const [theme, setTheme] = useState("light");
  const [form, setForm] = useState({
    name: "",
    type: "",
    owner: ""
  });

  useEffect(() => {
    axios.get("http://localhost:5001/api/assets")
      .then(res => setAssets(res.data));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const addAsset = async () => {
    if (!form.name || !form.type || !form.owner) return;
    const res = await axios.post("http://localhost:5001/api/assets", form);
    setAssets([...assets, res.data]);
    setForm({ name: "", type: "", owner: "" });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Asset Management System</h1>
        <div className="toggle" onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }>
          {theme === "light" ? "🌙 Dark" : "☀ Light"}
        </div>
      </div>

      <div className="card">
        <h3>Add New Asset</h3>
        <div className="form-row">
          <input placeholder="Asset Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input placeholder="Asset Type"
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
          />
          <input placeholder="Owner"
            value={form.owner}
            onChange={e => setForm({ ...form, owner: e.target.value })}
          />
        </div>
        <button onClick={addAsset}>Add Asset</button>
      </div>

      <div className="card">
        <h3>Asset List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {assets.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.type}</td>
                <td>{a.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
