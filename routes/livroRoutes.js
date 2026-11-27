import { Router } from "express";
import { alterarLivros, apagarLivros, buscarLivroId, cadastrarLivros, listarLivros } from "../controllers/livroController.js";

export const livroRoutes = Router()

livroRoutes.get("/",listarLivros)
livroRoutes.get("/:id",buscarLivroId)
livroRoutes.post("/",cadastrarLivros)    
livroRoutes.put("/:id",alterarLivros)
livroRoutes.delete("/:id",apagarLivros)