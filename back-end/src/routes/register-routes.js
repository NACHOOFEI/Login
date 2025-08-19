import express from "express";
import { body } from "express-validator";
import { register } from "../controllers/register-contorller";

const route = express.Router();

route.post(
  "/register",
  [
    body("username")
      .notEmpty()
      .withMessage("el nombre del usuario es obligatorio")
      .length({ min: 3 })
      .withMessage("El nombre debe tener al menos 3 caracteres"),

    body("email").isEmail().withMessage("debe ser un email valido"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("el contrasenia debe tener al como minimo 6 caracteres"),
  ],
  register
);
route.post(
  "/login",
  [
    body("email").isEmail().withMessage("Debe ser un email válido"),
    body("password").notEmpty().withMessage("La contraseña es obligatoria"),
  ],
  login
);

export default route;
