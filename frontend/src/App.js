import './App.css';
import { useState } from 'react';
import CharacterList from './components/CharacterList';
import AddCharacter from './components/AddCharacter';
import EditCharacter from './components/EditCharacter';

function App() {
  const [refresh, setRefresh] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const triggerRefresh = () => setRefresh(!refresh);

  return (
    <div className="app-background">
      <div className="card-container">
        <h1 className="title">Gestion des Personnages</h1>

        {editId && (
          <EditCharacter
            characterId={editId}
            onUpdated={() => {
              setEditId(null);
              triggerRefresh();
            }}
          />
        )}

        <CharacterList
          key={refresh}
          onEdit={(id) => setEditId(id)}
        />

       
        <button className="floating-btn" onClick={() => setShowAddModal(true)}>+</button>

        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
              <AddCharacter
                onAdded={() => {
                  setShowAddModal(false);
                  triggerRefresh();
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
