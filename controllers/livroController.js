import { varLivro } from "../models/Livro.js";

export async function listarLivros(requisicao,resposta){
    try{
        const livrosGet = await varLivro.findAll()
        resposta.status(200).json(livrosGet)
    } catch (erro){
        resposta.status(500).send("Erro ao listar os livros")
    }
}

export async function cadastrarLivros(requisicao,resposta) {
    const livro_1={
            titulo: requisicao.body.titulo,
            autor: requisicao.body.autor,
            anoPublicacao: requisicao.body.anoPublicacao
        }
        if(!livro_1.titulo.trim()){
            return resposta.status(400).json({"mensagem":"Título é obrigatório!"})
        }
        if(!livro_1.autor.trim()){
            return resposta.status(400).json({"mensagem":"Autor é obrigatório!"})
        }
        if(livro_1.anoPublicacao<0){
            return resposta.status(400).json({"mensagem":"Ano de Publicação tem que ser maior que zero!"})
        }
        try{
        const livroCadastrado = await varLivro.create(livro_1)
        resposta.status(201).json(livroCadastrado)
        } catch (erro) {
            resposta.status(500).send("Erro ao cadastrar o livro!")
        }
}

export async function buscarLivroId(requisicao,resposta) {
    try{
            const livroGetId = await varLivro.findByPk(requisicao.params.id)
            if(!livroGetId){
                return resposta.status(404).json({"mensagem":"Livro nao encontrado!"})
            }
            resposta.status(200).json(livroGetId)
        } catch (erro){
            resposta.status(500).send("Erro ao buscar o livro!")
        }
    
}

export async function alterarLivros(requisicao,resposta) {
    const livroAtualizado={
        titulo: requisicao.body.titulo,
        autor: requisicao.body.autor,
        anoPublicacao: requisicao.body.anoPublicacao
    }
    if(!livroAtualizado.titulo.trim()){
        return resposta.status(400).json({"mensagem":"Título é obrigatório!"})
    }
    if(!livroAtualizado.autor.trim()){
        return resposta.status(400).json({"mensagem":"Autor é obrigatório!"})
    }
    if(livroAtualizado.anoPublicacao<0){
        return resposta.status(400).json({"mensagem":"Ano de Publicação tem que ser maior que zero!"})
    }
    try{
    const livroListado = await varLivro.findByPk(requisicao.params.id)
    if(!livroListado){

        return resposta.status(400).json({"mensagem":"Livro não encontrado!"})
    }
        await livroListado.update(livroAtualizado)
        resposta.status(200).json(livroListado)
    } catch (erro) {
        resposta.status(500).send("Erro ao cadastrar o livro!")
    }
}

export async function apagarLivros(requisicao,resposta) {
    try{
        const livroDelete = await varLivro.findByPk(requisicao.params.id)
        if(!livroDelete){
            return resposta.status(404).json({"mensagem":"Livro nao encontrado!"})
        }
        await livroDelete.destroy()
        resposta.status(204).send()
    } catch (erro){
        resposta.status(500).send("Erro ao excluir o livro!")
    }
}