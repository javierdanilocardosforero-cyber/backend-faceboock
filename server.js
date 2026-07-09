const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Servir los archivos del frontend
app.use(express.static(path.join(__dirname, "../frontend-formulario")));

app.use(express.json());

app.post("/guardar", (req, res) => {
    console.log(req.body);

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
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});