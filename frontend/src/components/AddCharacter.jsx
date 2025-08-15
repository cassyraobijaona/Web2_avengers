import { useState } from "react";

export default function AddCharacter({ onAdded }) {
  const [form, setForm] = useState({ name: "", realName: "", universe: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/characters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        setMessage("Personnage ajouté !");
        setForm({ name: "", realName: "", universe: "" });
        onAdded();
      })
      .catch(() => setMessage("Erreur lors de l'ajout"));
  };

  return (
    <div>
      <h2>Ajouter un personnage</h2>
      {message && <div className="alert alert-success">{message}</div>}
      <form onSubmit={handleSubmit} className="mb-3">
        <input className="form-control mb-2" name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <input className="form-control mb-2" name="realName" placeholder="Nom réel" value={form.realName} onChange={handleChange} required />
        <input className="form-control mb-2" name="universe" placeholder="Univers" value={form.universe} onChange={handleChange} required />
        <button className="btn btn-primary">Ajouter</button>
      </form>
    </div>
  );
}
