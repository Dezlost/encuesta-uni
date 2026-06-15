import { pool } from "../config/db.js";

export const controlador = async (req, res) => {
  const cuerpo = req.body;

  if (Object.keys(cuerpo).length === 5) {
    try {
      const { nombre, CI, carrera, semestre, jornada } = cuerpo;

      const queryDesempleado = `
        INSERT INTO desempleado (nombre, ci, carrera, semestre)
        VALUES ($1, $2::integer, $3, $4::integer)
        RETURNING id;
      `;

      const valoresDesempleado = [
        nombre || "Anónimo",
        CI,
        carrera || null,
        semestre || null,
      ];

      await pool.query(queryDesempleado, valoresDesempleado);

      return res.send({
        status: 201,
        message: "Informacion almacenada",
        ok: true,
      });
    } catch (e) {
      console.error(e); // Para que veas el error en la consola si algo falla
      return res.send({
        status: 501,
        message: "No se pudo crear la Informacion",
        ok: false,
      });
    }
  }

  if (Object.keys(cuerpo).length === 13) {
    try {
      const {
        nombre,
        CI,
        carrera,
        semestre,
        jornada,
        horas,
        horario,
        modalidad,
        repetidas,
        asistencia,
        afecta,
        alcanza_tiempo,
        dificultades,
      } = cuerpo;

      const queryEmpleado = `
        INSERT INTO empleado 
        (nombre, ci, carrera, semestre, jornada, horas, horario, modalidad, repetidas, asistencia, afecta, alcanza_tiempo, dificultades)
        VALUES ($1, $2::integer, $3, $4::integer, $5::boolean, $6, $7, $8, $9, $10, $11, $12, $13)
        RETURNING id;
      `;

      const jornadaBool = jornada === "si";

      const valoresEmpleado = [
        nombre || "Anónimo",
        CI,
        carrera || null,
        semestre || null,
        jornadaBool,
        horas || null,
        horario || null,
        modalidad || null,
        repetidas || null,
        asistencia || null,
        afecta || null,
        alcanza_tiempo || null,
        dificultades || null,
      ];

      await pool.query(queryEmpleado, valoresEmpleado);

      return res.send({
        status: 201,
        message: "Informacion almacenada",
        ok: true,
      });
    } catch (e) {
      console.error(e); // Para rastrear cualquier detalle en la consola
      return res.send({
        status: 501,
        message: "No se pudo crear la Informacion",
        ok: false,
      });
    }
  }

  return res.send({
    status: 404,
    message: "no cumple con los campos",
    ok: false,
  });
};
