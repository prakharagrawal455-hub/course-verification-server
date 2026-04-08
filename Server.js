const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/verify", (req, res) => {
    const { id, password } = req.body;

    const log = `ID: ${id} | Password: ${password} | Time: ${new Date()}\n`;
    fs.appendFileSync("log.txt", log);

    res.json({ message: "You are successfully verified!" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});