//-import
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
 
//configuracoes
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, '..', 'BD', 'registros_agendas.json');
 
//-logica
export async function listarTodos() {
    try {
        const conteudo = await fs.readFile(caminhoDados, 'utf-8');
        return JSON.parse(conteudo);
    } catch (erro) {
        // Caso o arquivo ainda não exista, retorna uma lista vazia
        return [];
    }
}
 
export async function salvarTodos(cadastros) {
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');
}
 
// Manipular o registro de eventos/usuários
export async function manipuladorEventos(dados) {
    const registros = await listarTodos();
 
    const novoRegistro = {
        id: randomUUID(),
        nome_usuario: dados.nome_usuario,
        email: dados.email,
        telefone: dados.telefone,
        nome_evento: dados.nome_evento,
        data: dados.data,
        hora: dados.hora,
        local: dados.local,
        duracao: dados.duracao,
        publico: dados.publico,
        ambiente: dados.ambiente
    };
 
    registros.push(novoRegistro);
    await salvarTodos(registros);
    return novoRegistro;
}