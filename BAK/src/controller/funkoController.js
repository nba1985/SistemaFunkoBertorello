const { sql, getConnection } = require("../config/db");

async function probarConexion(req, res) {
  try {
    const pool = await getConnection();
    const resultado = await pool.request().query("SELECT 1 AS ok");

    res.json({
      ok: true,
      mensaje: "Conexión correcta con SQL Server",
      resultado: resultado.recordset
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "No se pudo conectar con SQL Server",
      error: error.message
    });
  }
}

async function obtenerFunkos(req, res) {
  try {
    const pool = await getConnection();

    const resultado = await pool.request().query(`
      SELECT Id AS id, Nombre AS nombre, Tipo AS tipo, Numero AS numero, Disponible AS disponible
      FROM FunkosPops
      ORDER BY Id DESC
    `);

    res.json(resultado.recordset);

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener funkos",
      error: error.message
    });
  }
}

async function crearFunko(req, res) {
  try {
    const { nombre, tipo, numero, disponible } = req.body;

    if (!nombre || !tipo || numero === undefined || disponible === undefined) {
      return res.status(400).json({
        mensaje: "Debe completar todos los datos"
      });
    }

    const pool = await getConnection();

    const resultado = await pool.request()
      .input("nombre", sql.NVarChar(100), nombre)
      .input("tipo", sql.NVarChar(50), tipo)
      .input("numero", sql.Int, Number(numero))
      .input("disponible", sql.Bit, disponible === true || disponible === "true")
      .query(`
        INSERT INTO FunkosPops (Nombre, Tipo, Numero, Disponible)
        OUTPUT INSERTED.Id AS id, INSERTED.Nombre AS nombre, INSERTED.Tipo AS tipo,
               INSERTED.Numero AS numero, INSERTED.Disponible AS disponible
        VALUES (@nombre, @tipo, @numero, @disponible)
      `);

    res.status(201).json({
      mensaje: "Funko guardado correctamente",
      funko: resultado.recordset[0]
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al guardar funko",
      error: error.message
    });
  }
}

async function eliminarFunko(req, res) {
  try {
    const { id } = req.params;

    const pool = await getConnection();

    const resultado = await pool.request()
      .input("id", sql.Int, Number(id))
      .query("DELETE FROM FunkosPops WHERE Id = @id");

    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({
        mensaje: "Funko no encontrado"
      });
    }

    res.json({
      mensaje: "Funko eliminado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar funko",
      error: error.message
    });
  }
}

module.exports = {
  probarConexion,
  obtenerFunkos,
  crearFunko,
  eliminarFunko
};