import express from "express";
import bruxos from "./src/data/bruxos.js"

const app = express();
const portServer = 3000;

app.get("/", (req, res) => {
    res.send(`Entrando no mundo de Hogwarts!`)
})

app.get(`/bruxos`, (req, res) => {
    res.json(bruxos);
})

app.listen(portServer, () => {
    console.log(`APi dos bruxos está no ar na porta 300!`);
}) 