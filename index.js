const express = require('express');
const app = express();
const port = 3000;
const db = require('./database.js');

app.use(express.static('public'));
app.use(express.json());

app.get('/api/transactions', (req, res) => {
    console.log('GET /api/transactions');
    db.all("SELECT * FROM transactions ORDER BY date DESC", [], (err, rows) => {
        if (err) {
            console.error(err.message);
            res.status(400).json({"error":err.message});
            return;
        }
        console.log('Returning transactions:', rows);
        res.json({
            "message":"success",
            "data":rows
        })
    });
});

app.post('/api/transactions', (req, res) => {
    console.log('POST /api/transactions with body:', req.body);
    const { type, description, amount, date } = req.body;
    const sql = 'INSERT INTO transactions (type, description, amount, date) VALUES (?,?,?,?)';
    const params = [type, description, amount, date];
    db.run(sql, params, function (err, result) {
        if (err){
            console.error(err.message);
            res.status(400).json({"error": err.message})
            return;
        }
        const newTransaction = {
            "id" : this.lastID,
            "type": type,
            "description": description,
            "amount": amount,
            "date": date
        };
        console.log('New transaction:', newTransaction);
        res.json({
            "message": "success",
            "data": newTransaction
        })
    });
});


app.listen(port, () => {
  console.log(`Uygulama http://localhost:${port} adresinde çalışıyor`);
});
