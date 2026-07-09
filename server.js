const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend funcionando correctamente");
});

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

app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});