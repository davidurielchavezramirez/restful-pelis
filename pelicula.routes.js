const express = require('express');
const router = express.Router();
const peliculaService = require('../services/pelicula.service');

// get -> /peliculas (obtener todas las peliculas)
router.get('/', async (req, res) => {
  try {
    const peliculas = await peliculaService.obtenerTodas();
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: 'error al obtener peliculas' });
  }
});

// get -> /peliculas/:id (obtener una pelicula)
router.get('/:id', async (req, res) => {
  try {
    const pelicula = await peliculaService.obtenerPorId(req.params.id);
    if (!pelicula) {
      return res.status(404).json({ error: 'pelicula no encontrada' });
    }
    res.json(pelicula);
  } catch (error) {
    res.status(500).json({ error: 'error al obtener la pelicula' });
  }
});

// post -> /peliculas (crear una pelicula)
router.post('/', async (req, res) => {
  try {
    const pelicula = await peliculaService.crear(req.body);
    res.status(201).json(pelicula);
  } catch (error) {
    res.status(400).json({ error: 'error al crear la pelicula', detalle: error.message });
  }
});

// put -> /peliculas/:id (actualizar una pelicula)
router.put('/:id', async (req, res) => {
  try {
    const pelicula = await peliculaService.actualizar(req.params.id, req.body);
    if (!pelicula) {
      return res.status(404).json({ error: 'pelicula no encontrada' });
    }
    res.json(pelicula);
  } catch (error) {
    res.status(400).json({ error: 'error al actualizar la pelicula', detalle: error.message });
  }
});

// delete -> /peliculas/:id (eliminar una pelicula)
router.delete('/:id', async (req, res) => {
  try {
    const pelicula = await peliculaService.eliminar(req.params.id);
    if (!pelicula) {
      return res.status(404).json({ error: 'pelicula no encontrada' });
    }
    res.json({ mensaje: 'pelicula eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'error al eliminar la pelicula' });
  }
});

module.exports = router;
