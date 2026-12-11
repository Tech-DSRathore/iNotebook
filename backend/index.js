require('dotenv').config();
const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');            // ✅ add

connectToMongo();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());                         // ✅ add
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
  console.log(`iNotebook backend listening at http://localhost:${port}`);
});