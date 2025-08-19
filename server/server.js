const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let items = [
  { id: 1, nombre: 'Primer item', descripcion: 'Demo', votosPos: 0, votosNeg: 0 }
];

app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/items', (req, res) => {
  const it = req.body;
  if (!it || !it.nombre) return res.status(400).json({ ok: false, msg: 'nombre requerido' });
  const newItem = {
    id: Date.now(),
    nombre: it.nombre,
    descripcion: it.descripcion || '',
    votosPos: 0,
    votosNeg: 0
  };
  items.push(newItem);
  res.json({ ok: true, item: newItem });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
