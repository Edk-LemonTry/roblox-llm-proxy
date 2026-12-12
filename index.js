const express = require('express');
const app = express();
app.use(express.json());

// Esta es la puerta principal, solo para que el navegador no dé error
app.get('/', (req, res) => {
  res.send('¡Hola! El proxy está funcionando. Roblox ya puede usarlo.');
});

// Esta ruta es para PROBAR que tu clave funciona. Tú la abres en el navegador.
app.get('/probar', async (req, res) => {
  try {
    const respuesta = await fetch('https://api.freellmapi.com/v1/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + process.env.FREE_LLM_API_KEY
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        prompt: 'Di solo la palabra HOLA',
        max_tokens: 20
      })
    });

    const datos = await respuesta.json();
    res.json(datos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al probar' });
  }
});

// Esta es la ruta que usa ROBLOX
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
