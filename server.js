import express from "express";
import cors from "cors";
import { controlador } from "./src/controller/main.controller.js";

const port = process.env.PORT || 3000;

const server = express();

server.use(express.json());
server.use(cors());
server.post("/encuesta", controlador);

server.listen(port, () => {
  console.log(`Server corriendo en http://localhost:${port}`);
});
