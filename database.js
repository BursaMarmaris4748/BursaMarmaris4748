const sqlite3 = require('sqlite3').verbose();

const DBSOURCE = "db.sqlite";

let db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
      // Cannot open database
      console.error(err.message)
      throw err
    }else{
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type text,
            description text,
            amount real,
            date text
            )`,
        (err) => {
            if (err) {
                // Table already created
            }else{
                // Table just created, creating some rows
                const insert = 'INSERT INTO transactions (type, description, amount, date) VALUES (?,?,?,?)';
                db.run(insert, ["gelir","Maaş",3000,"2023-11-15"]);
                db.run(insert, ["gider","Kira",1000,"2023-11-16"]);
            }
        });
    }
});


module.exports = db
