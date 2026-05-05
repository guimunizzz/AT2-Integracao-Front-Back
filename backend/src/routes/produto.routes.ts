import { Router } from "express";
import { ProdutoController } from "../controllers/produtos.controller";

const produtoController = new ProdutoController();
const produtoRoutes = Router();

produtoRoutes.get('/produtos', produtoController.selecionaTodos);

produtoRoutes.post('/produtos', produtoController.adicionarProduto);

produtoRoutes.put('/produtos', produtoController.editarProduto);

produtoRoutes.delete('/produtos', produtoController.deletarProduto);

export default produtoRoutes;