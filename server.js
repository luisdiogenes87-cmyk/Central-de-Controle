const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configurar Banco de Dados SQLite
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Erro ao conectar com o SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        db.run(`CREATE TABLE IF NOT EXISTS activities (
            id TEXT PRIMARY KEY,
            member TEXT,
            title TEXT,
            type TEXT,
            description TEXT,
            status TEXT,
            priority TEXT,
            progress INTEGER,
            date TEXT,
            originalDate TEXT,
            createdAt TEXT,
            history TEXT
        )`);
    }
});

// ------------- ROTAS DA API -------------

// Retornar todas as atividades
app.get('/api/activities', (req, res) => {
    db.all(`SELECT * FROM activities`, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        // Fazer parse do JSON armazenado no history
        const activities = rows.map(row => ({
            ...row,
            history: row.history ? JSON.parse(row.history) : []
        }));
        res.json(activities);
    });
});

// Criar nova atividade
app.post('/api/activities', (req, res) => {
    const act = req.body;
    const historyJSON = JSON.stringify(act.history || []);
    
    db.run(
        `INSERT INTO activities (id, member, title, type, description, status, priority, progress, date, originalDate, createdAt, history) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [act.id, act.member, act.title, act.type, act.description, act.status, act.priority, act.progress, act.date, act.originalDate, act.createdAt, historyJSON],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({ message: 'Atividade criada', id: act.id });
        }
    );
});

// Atualizar atividade (editar ou concluir)
app.put('/api/activities/:id', (req, res) => {
    const act = req.body;
    const historyJSON = JSON.stringify(act.history || []);
    
    db.run(
        `UPDATE activities SET 
            member = ?, title = ?, type = ?, description = ?, status = ?, 
            priority = ?, progress = ?, date = ?, originalDate = ?, history = ?
         WHERE id = ?`,
        [act.member, act.title, act.type, act.description, act.status, 
         act.priority, act.progress, act.date, act.originalDate, historyJSON, act.id],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Atividade atualizada', id: act.id });
        }
    );
});

// Remover atividade
app.delete('/api/activities/:id', (req, res) => {
    const id = req.params.id;
    db.run(`DELETE FROM activities WHERE id = ?`, id, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Atividade removida', id });
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
