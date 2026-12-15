const db = require('../config/db');

const PersonalModel = {
  async obtenerTodos() {
    const [filas] = await db.query('SELECT * FROM personal ORDER BY id ASC');
    return filas;
  },

  async crear(datos) {
    const sql = `
      INSERT INTO personal
        (cedula, nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.cedula,
      datos.nombres,
      datos.apellidos,
      datos.ciudad,
      datos.telefono,
      datos.sexo,
      datos.email,
      datos.fechanac,
      datos.salario,
      datos.profesion
    ];
    const [resultado] = await db.query(sql, valores);
    return resultado.insertId;
  }
};

module.exports = PersonalModel;