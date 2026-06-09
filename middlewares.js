// middleware de logger: registra cada peticion en consola
const logger = (req, res, next) => {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] ${req.method} ${req.url}`);
  next();
};

// middleware para validar api key
const validarApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  const apiKeyValida = process.env.API_KEY || 'mi-api-key-secreta';

  if (!apiKey || apiKey !== apiKeyValida) {
    return res.status(401).json({ error: 'api key invalida o no proporcionada' });
  }
  next();
};

module.exports = { logger, validarApiKey };
