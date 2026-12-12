const express = require('express');
const app = express();
app.use(express.json());

app.post('/llm', async (req, res) => {
  const prompt = req.body.prompt;
  if (!prompt) return res.status(400).json({ error: 'Falta prompt' });

  try {
    const respuesta = await fetch('https://api.freellmapi.com/v1/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + process.env.FREE_LLM_API_KEY
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        prompt: prompt,
        max_tokens: 150
      })
    });

    const datos = await respuesta.json();
    res.json(datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error en el proxy' });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log('Proxy listo en puerto ' + PORT));
