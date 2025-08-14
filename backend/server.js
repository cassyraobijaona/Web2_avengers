const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = 5000;


app.use(cors());
app.use(bodyParser.json());


let characters = require('./characters.json').characters;


app.get('/characters', (req, res) => {
  res.json(characters);
});


app.get('/characters/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const character = characters.find(c => c.id === id);
  if (character) {
    res.json(character);
  } else {
    res.status(404).json({ message: 'Personnage non trouvé' });
  }
});


app.post('/characters', (req, res) => {
  const newCharacter = {
    id: characters.length ? characters[characters.length - 1].id + 1 : 1,
    name: req.body.name,
    realName: req.body.realName,
    universe: req.body.universe
  };
  characters.push(newCharacter);
  saveData();
  res.status(201).json(newCharacter);
});


app.put('/characters/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = characters.findIndex(c => c.id === id);
  if (index !== -1) {
    characters[index] = { id, ...req.body };
    saveData();
    res.json(characters[index]);
  } else {
    res.status(404).json({ message: 'Personnage non trouvé' });
  }
});


app.delete('/characters/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = characters.findIndex(c => c.id === id);
  if (index !== -1) {
    const deleted = characters.splice(index, 1);
    saveData();
    res.json(deleted);
  } else {
    res.status(404).json({ message: 'Personnage non trouvé' });
  }
});


function saveData() {
  fs.writeFileSync('./characters.json', JSON.stringify({ characters }, null, 2));
}


app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
