import bcrypt from "bcrypt";
import { pool } from "../data/conection-sql";
import { validationResult } from "express-validator";

export const register = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { nombre, email, password_hash } = req.body;

    const hashedPassword = await bcrypt.hash(password_hash, 10);

    const valiNombre = await pool.query(
      "SELECT * FROM usuario WHERE nombre = $1",
      [nombre]
    );
    if (valiNombre.rows.length > 0)
      return res.status(400).json({ error: "el nombre ya esta en uso" });

    const valiEmail = await pool.query(
      "SELECT * FROM usuario WHERE email = $1",
      [email]
    );
    if (valiEmail.rows.length > 0)
      return res.status(400).json({ error: "el email ya esta en uso" });

    const result = await pool.query(
      "INSERT INTO usuario(nombre, email, password_hash) VALUES ($1,$2,$3) RETURNING id,nombre,email",
      [nombre, email, hashedPassword]
    );
    res.status(201).json({
      message: "usuario registrado correctamente",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "error del servidor" });
  }
};
