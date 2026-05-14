const cors = require('cors');

// Configurar CORS para aceptar peticiones de Netlify y desarrollo
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:8080',
    'https://genesismotors.netlify.app' // Reemplaza con tu URL de Netlify
  ],
  credentials: true
}));