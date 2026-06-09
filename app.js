const express = require('express');
const sequelize = require('./modules/database');
const { logger, validarApiKey } = require('./modules/middlewares');
const peliculaRoutes = require('./routes/pelicula.routes');

// importar modelo para que sequelize lo registre
require('./modules/pelicula.model');

const app = express();
const PORT = process.env.PORT || 3000;

// middlewares globales
app.use(express.json());
app.use(logger);
app.use(validarApiKey);

// rutas
app.use('/peliculas', peliculaRoutes);

// ruta raiz
app.get('/', (req, res) => {
  res.json({ mensaje: 'api restful de peliculas funcionando' });
});

// sincronizar base de datos e iniciar servidor
sequelize.sync({ alter: true })
  .then(() => {
    console.log('base de datos sincronizada con sqlite');
    app.listen(PORT, () => {
      console.log(`servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('error al conectar con la base de datos:', error);
  });
