import express from "express";
import { fileURLToPath } from "node:url";
// 1. Caminho corrigido: direto na mesma pasta do servidor.js
import { manipuladorEventos } from "./MANIPULADOR/manipulador_arquivos.js";
 
// config server
export const app = express();
app.use(express.json());
 
// 2. Pasta em maiúsculo conforme está no seu Explorador (FRONTEND)
const pastaFront = fileURLToPath(new URL("../FRONTEND/", import.meta.url));

app.use(express.static(pastaFront));
app.use(express.urlencoded({ extended: true }));
 
//-rotas
// 3. Redireciona direto para o seu index.html
app.get("/", (req, res) => {
    res.redirect("/index.html");
});
 
// Rota 2: Receber os dados do formulário
app.post("/cadastrar-evento", async (req, res) => {
    try {
        const novoEvento = await manipuladorEventos(req.body);
        res.status(201).json({
            mensagem: "Evento cadastrado com sucesso! ;)",
            dados: novoEvento
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
        console.log("Erro ao cadastrar evento:", error);
    }
});
 
//-funcoes auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000: http://localhost:3000");
});