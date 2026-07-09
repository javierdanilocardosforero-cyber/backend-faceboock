const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post("/guardar", (req, res) => {
    fs.appendFile(
        path.join(__dirname, "datos.txt"),
        JSON.stringify(req.body) + "\n",
        (err) => {
            if (err) return res.status(500).send("Error");

            res.send("Guardado");
        }
    );
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});