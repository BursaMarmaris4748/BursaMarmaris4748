const express = require('express');
const app = express();
const port = 3000;
const db = require('./database.js');

app.use(express.static('public'));
app.use(express.json());

app.get('/api/transactions', (req, res) => {
    db.all("SELECT * FROM transactions ORDER BY date DESC", [], (err, rows) => {
        if (err) {
            res.status(400).json({"error":err.message});
            return;
        }
        res.json({
            "message":"success",
            "data":rows
        })
    });
});

app.post('/api/transactions', (req, res) => {
    const { type, description, amount, date } = req.body;

    if (!description || typeof description !== 'string' || description.trim() === '') {
        return res.status(400).json({ "error": "Geçersiz açıklama." });
    }
    if (!amount || typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({ "error": "Tutar sıfırdan büyük bir sayı olmalıdır." });
    }
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ "error": "Geçersiz tarih formatı. YYYY-MM-DD kullanın." });
    }
    if (!['gelir', 'gider'].includes(type)) {
        return res.status(400).json({ "error": "Geçersiz işlem tipi." });
    }

    const sql = 'INSERT INTO transactions (type, description, amount, date) VALUES (?,?,?,?)';
    const params = [type, description, amount, date];
    db.run(sql, params, function (err, result) {
        if (err){
            res.status(400).json({"error": err.message})
            return;
        }
        res.json({
            "message": "success",
            "data": {
                "id" : this.lastID,
                "type": type,
                "description": description,
                "amount": amount,
                "date": date
            }
        })
    });
});


app.listen(port, () => {
  console.log(`Uygulama http://localhost:${port} adresinde çalışıyor`);
});
