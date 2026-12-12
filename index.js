// -----------------------------------------------------
//  ROBLOX LLM PROXY – Render (Node.js)
// -----------------------------------------------------
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
require('dotenv').config();   // carga variables de .env

const app = express();
app.use(express.json());      // permite leer JSON en el cuerpo

// Ruta que Roblox llamará
app.post('/llm', async (req, res) => {
    const prompt = req.body.prompt;
    if (!prompt) return res.status(400).json({ error: "Missing prompt" });

    try {
        const apiResponse = await fetch('https://api.freellmapi.com/v1/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // <-- la clave secreta se lee desde la variable de entorno -->
                'Authorization': `Bearer ${process.env.FREE_LLM_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',   // o el modelo que indique la doc
                prompt: prompt,
                max_tokens: 150
            })
        });

        const data = await apiResponse.json();   // lo que devuelve freeLLMAPI
        res.json(data);                          // lo reenviamos a Roblox
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Proxy error" });
    }
});

// -----------------------------------------------------
//  Iniciar el servidor
// -----------------------------------------------------
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Proxy listo en puerto ${PORT}`));
