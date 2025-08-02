const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456789',
    database: 'healthy_react'
});

db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('MySQL connected...');
});

app.get('/Table', (req, res) => {
    const sql = 'SELECT * FROM habits';
    db.query(sql, (err, result) => {
        if (err) throw err;
        res.send(result);
    });
});

// app.post('/login', (req, res) => {
//     const newUser = req.body;
//     const sql = 'INSERT INTO signin ()';
//     db.query(sql, newUser, (err, result) => {
//         if (err) throw err;
//         res.send(result);
//     });
// });


app.post("/Table", (req, res) => {
    const { username, email, password } = req.body;
    const sql = "INSERT INTO habits (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
      if (err) {
        console.error("Database insertion error:", err);
        res.status(500).send("Internal server error");
      } else {
        res.status(201).send("User registered successfully");
      }
    });
  });

  app.post('/Signin',(req,res)=>{
    const { username,password}=req.body;
    const sql= 'SELECT * FROM habits WHERE username=? AND password=?';
    db.query(sql,[username,password],(err,result)=>{
        if(err) throw err;
        if(result.length>0){
            res.status(200).send({message:"Login successful",user:result[0]});
        }else{
            res.status(401).send({message:"Invalid password"});
        }
    });
  });
  
  
app.put('/Table/:id', (req, res) => {
    const { id } = req.params;
    const updatedUser = req.body;
    const sql = 'UPDATE habits SET ? WHERE id = ?';
    db.query(sql, [updatedUser, id], (err, result) => {
        if (err) throw err;
        res.send(result);
    });
});

app.delete('/Table/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM habits WHERE id = ?';
    db.query(sql, id, (err, result) => {
        if (err) throw err;
        res.send(result);
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});