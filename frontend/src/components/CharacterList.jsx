import { useEffect, useState } from "react";

export default function CharacterList({ onEdit }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchCharacters = () => {
    setLoading(true);
    fetch("http://localhost:5000/characters")
      .then(res => res.json())
      .then(data => {
        setCharacters(data);
        setLoading(false);
      })
      .catch(() => {
        setMessage("Erreur lors du chargement des personnages");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const deleteCharacter = (id) => {
    if (!window.confirm("Supprimer ce personnage ?")) return;
    fetch(`http://localhost:5000/characters/${id}`, { method: "DELETE" })
      .then(() => {
        setMessage("Personnage supprimé avec succès !");
        fetchCharacters();
      })
      .catch(() => setMessage("Erreur lors de la suppression"));
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Liste des personnages</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <ul className="list-group">
        {characters.map(c => (
          <li key={c.id} className="list-group-item d-flex justify-content-between">
            {c.name} ({c.universe})
            <div>
              <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(c.id)}>Modifier</button>
              <button className="btn btn-danger btn-sm" onClick={() => deleteCharacter(c.id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
