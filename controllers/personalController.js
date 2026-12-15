const PersonalModel = require('../models/personalModel');

const personalController = {
  async listar(req, res) {
    try {
      const registros = await PersonalModel.obtenerTodos();
      res.render('index', { registros, error: null });
    } catch (err) {
      console.error(err);
      res.status(500).render('index', {
        registros: [],
        error: 'Error al consultar la tabla personal: ' + err.message
      });
    }
  },

  async guardar(req, res) {
    try {
      await PersonalModel.crear(req.body);
      res.redirect('/');
    } catch (err) {
      console.error(err);
      const registros = await PersonalModel.obtenerTodos().catch(() => []);
      res.status(500).render('index', {
        registros,
        error: 'Error al guardar el registro: ' + err.message
      });
    }
  }
};

module.exports = personalController;