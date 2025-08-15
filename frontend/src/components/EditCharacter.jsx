import { useEffect, useState } from "react";

export default function EditCharacter({ characterId, onUpdated }) {
  const [form, setForm] = useState({ name: "", realName: "", universe: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (characterId) {
      fetch(`http://localhost:5000/characters/${characterId}`)
        .then(res => res.json())
        .then(data => setForm(data))
        .catch(() => setMessage("Erreur lors du chargement"));
    }
  }, [characterId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/characters/${characterId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        setMessage("Personnage modifié !");
        onUpdated();
      })
      .catch(() => setMessage("Erreur lors de la modification"));
  };

  if (!characterId) return null;

  return (
    <div>
      <h2>Modifier un personnage</h2>
      {message && <div className="alert alert-success">{message}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="name" placeholder="Nom" value={form.name} onChange={handleChange} required />
        <input className="form-control mb-2" name="realName" placeholder="Nom réel" value={form.realName} onChange={handleChange} required />
        <input className="form-control mb-2" name="universe" placeholder="Univers" value={form.universe} onChange={handleChange} required />
        <button className="btn btn-success">Mettre à jour</button>
      </form>
    </div>
  );
}
