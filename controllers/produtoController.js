import { Prod } from "../models/Produto.js";

export async function listarProdutos(requisicao,resposta){
    try{
        const produtosGet = await Prod.findAll()
        resposta.status(200).json(produtosGet)
    } catch (erro){
        resposta.status(500).send("Erro ao listar os produtos")
    }
}

export async function cadastrarProdutos(requisicao,resposta) {
    const produto_1={
            nome_prod: requisicao.body.nome,
            preco_prod: requisicao.body.preco,
            quantidade_prod: requisicao.body.quantidade
        }
        if(!produto_1.nome_prod.trim()){
            return resposta.status(400).json({"mensagem":"Nome é obrigatório!"})
        }
        try{
        const produtoCadastrado = await Prod.create(produto_1)
        resposta.status(201).json(produtoCadastrado)
        } catch (erro) {
            resposta.status(500).send("Erro ao cadastrar o produto!")
    
        }
}

export async function buscarProdutoId(requisicao,resposta) {
    try{
            const produtoGetId = await Prod.findByPk(requisicao.params.id)
            if(!produtoGetId){
                return resposta.status(404).json({"mensagem":"Produto nao encontrado!"})
            }
            resposta.status(200).json(produtoGetId)
        } catch (erro){
            resposta.status(500).send("Erro ao buscar produto!")
        }
    
}

export async function alterarProdutos(requisicao,resposta) {
    const produtoAtualizado={
        nome_prod: requisicao.body.nome,
        preco_prod: requisicao.body.preco,
        quantidade_prod: requisicao.body.quantidade
    }
    if(!produtoAtualizado.nome_prod.trim()){
        return resposta.status(400).json({"mensagem":"Nome é obrigatório!"})
    }
    try{
    const produtoListado = await Prod.findByPk(requisicao.params.id)
    if(!produtoListado){

        return resposta.status(400).json({"mensagem":"Produto não encontrado!"})
    }
        await produtoListado.update(produtoAtualizado)
        resposta.status(200).json(produtoListado)
    } catch (erro) {
        resposta.status(500).send("Erro ao cadastrar o produto!")
    }
}

export async function apagarProdutos(requisicao,resposta) {
    try{
        const produtoDelete = await Prod.findByPk(requisicao.params.id)
        if(!produtoDelete){
            return resposta.status(404).json({"mensagem":"Produto nao encontrado!"})
        }
        await produtoDelete.destroy()
        resposta.status(204).send()
    } catch (erro){
        resposta.status(500).send("Erro ao excluir produto!")
    }
}