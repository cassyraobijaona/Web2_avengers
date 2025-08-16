import { useEffect, useState } from 'react';

function CharacterList({ onEdit }) {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/characters')
      .then(res => res.json())
      .then(data => setCharacters(data));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce personnage ?")) {
      await fetch(`http://localhost:5000/characters/${id}`, {
        method: 'DELETE'
      });
      setCharacters(characters.filter(c => c.id !== id));
    }
  };

  return (
    <div className="table-container">
      <table className="character-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Real Name</th>
            <th>Universe</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {characters.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.realName}</td>
              <td>{c.universe}</td>
              <td className="action-buttons">
                <button className="btn-edit" onClick={() => onEdit(c.id)}>Modifier</button>
                <button className="btn-delete" onClick={() => handleDelete(c.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CharacterList;
