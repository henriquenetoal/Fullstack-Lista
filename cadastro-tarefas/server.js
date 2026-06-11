const express = require('express');
const cors = require('cors');
const path = require('path');

const db = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/tarefas', (req, res) => {
    db.all('SELECT * FROM tarefas', [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

app.post('/tarefas', (req, res) => {
    const { descricao } = req.body;

    db.run(
        'INSERT INTO tarefas (descricao) VALUES (?)',
        [descricao],
        function(err) {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                descricao
            });
        }
    );
});

app.delete('/tarefas/:id', (req, res) => {
    db.run(
        'DELETE FROM tarefas WHERE id = ?',
        [req.params.id],
        function(err) {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensagem: 'Tarefa removida'
            });
        }
    );
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
