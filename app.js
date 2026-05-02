const express = require('express');
const taskrouter = require('./Routes/tasks');

const app = express();
const port = 3000;

app.use(express.json());

app.use('/task', taskrouter);

app.get('/', (req, res) => {
    res.json("Mi primer backed");
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
