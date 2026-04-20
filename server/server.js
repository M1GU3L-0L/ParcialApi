const express = require("express");
const { getJson } = require("serpapi");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());  // Agrega

app.get("/api/amazon/search", async (req, res) => {  // Cambia ruta + params
    try {
        const { palabra = "coffee", pagina = 1 } = req.query;  // Params del frontend
        const response = await getJson({
            engine: "amazon",
            k: palabra,  // Query de búsqueda
            page: pagina,
            amazon_domain: "amazon.com",  // O amazon.com.mx
            api_key: process.env.API_KEY
        });
        res.json(response.organic_results);  // Envía full response, no solo organic_results
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error SerpApi: " + error.message });
    }
});

app.listen(3001, () => {  // Puerto 3001 para no chocar con React (3000)
    console.log("Servidor en http://localhost:3001");
});