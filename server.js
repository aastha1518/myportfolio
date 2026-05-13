const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "aastha@123",
  database: "portfolio"
});

db.connect((err)=>{
  if(err){
    console.log("Database connection error:",err);
  } else{
    console.log("MySQL Connected");
  }
});

app.post("/contact", (req, res) => {

  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name,email,message) VALUES (?,?,?)";

  db.query(sql, [name, email, message], (err, result) => {

    if (err) {
      console.log(err);
      res.send("Error saving message");
    } else {
      res.send("Message saved successfully");
    }

  });

});

app.get("/messages",(req,res)=>{
  const sql = "SELECT * FROM Contacts";

  db.query(sql,(err,result)=>{
    if(err){
      console.log(err);
      res.send("Error fetching messages");
    }else{
      res.json(result);
    }
  });
});

app.listen(5000,()=>{
  console.log("Server running on port 5000");
});