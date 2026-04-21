const express = require("express");
const { getJson } = require("serpapi");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/amazon/search", async (req, res) => {
    try {
        const { palabra = "coffee" } = req.query;

        const response = await getJson({
            engine: "amazon",
            k: palabra,
            amazon_domain: "amazon.com",
            api_key: process.env.API_KEY
        });

        console.log("Respuesta SerpApi:", response);

        // 🔥 Siempre devolver array
        if (!response.organic_results) {
            return res.json([]);
        }

        res.json(response.organic_results);

    } catch (error) {
        console.error("ERROR:", error.message);

        // 🔥 Nunca romper frontend
        res.json([]);
    }
});

app.listen(3001, () => {
    console.log("Servidor en http://localhost:3001");
});