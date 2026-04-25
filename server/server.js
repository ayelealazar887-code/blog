const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname,"public")));
app.use(cors());
app.use(express.json());

const port = 5000;

const db = mysql.createConnection({ 
    host: "localhost",
    username: "root",
    password: "username",
    database: "students"
 });

 app.listen(port, () => console.log(`server listening at port ${port}`))