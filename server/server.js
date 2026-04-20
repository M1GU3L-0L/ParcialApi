const express = require("express");
const { getJson } = require("serpapi");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.get("/amazon", async (req, res) => {
    try {
        const response = await getJson({
            engine: "amazon",
            google_domain: "amazon.com",
            api_key: process.env.API_KEY
        });
        res.json(response.images_results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error consultando SerpApi" });
    }
});
app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});