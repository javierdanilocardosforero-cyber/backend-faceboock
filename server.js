const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("Backend funcionando correctamente");
});

// Guardar datos
app.post("/guardar", (req, res) => {
    console.log("Datos recibidos:", req.body);

    fs.appendFile(
        path.join(__dirname, "datos.txt"),
        JSON.stringify(req.body) + "\n",
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    mensaje: "Error al guardar los datos"
                });
            }

            res.status(200).json({
                mensaje: "Datos guardados correctamente"
            });
        }
    );
});

// Ver los datos guardados
app.get("/datos", (req, res) => {
    const archivo = path.join(__dirname, "datos.txt");

    fs.readFile(archivo, "utf8", (err, data) => {
        if (err) {
            return res.status(404).send("No hay datos guardados.");
        }

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});