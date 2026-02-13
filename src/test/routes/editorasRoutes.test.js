// Hooks
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import app from '../../app.js';
import request from 'supertest';

let server;
beforeEach(() => {
    const port = 3000;
    server = app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
});

afterEach(() => {
    server.close();
});

describe('Testes para as rotas de editoras', () => {
    it('Deve listar todas as editoras', async () => {
        const resposta = await request(app)
            .get('/editoras')
            .set('Accept', 'application/json') //indica que o cliente aceita receber uma resposta em formato JSON
            .expect('Content-Type', /json/) //indica que a resposta deve ser do tipo JSON   
            .expect(200);

        expect(resposta.body[0].email).toEqual('e@e.com');
    });


});

//Salvar o id da editora criada para ser deletada posteriormente
//Quando faz o post ele retorna o id da editora criada, então salva esse id para usar no delete
let idResposta;
describe('Post em Editoras', () => {
    it('Deve cadastrar uma nova editora', async () => {
        const resposta = await request(app)
            .post('/editoras')
            .send({
                "nome": "Editora Teste",
                "cidade": "Cidade Teste",
                "email": "teste@teste.com"
            })
            .expect(201);
        idResposta = resposta.body.content.id;
    });

    it('Deve não adicionar nada ao passar um campo vazio', async () => {
        await request(app)
            .post('/editoras')
            .send({})
            .expect(400);
    });

    describe('Get em /editoras/id', () => {
        it('Deve retornar uma editora específica', async () => {
            await request(app)
                .get(`/editoras/${idResposta}`)
                .expect(200);
        });
    });


    //Fazer teste usando tabelas com laço de repetição para testar vários casos de atualização, como atualizar apenas um campo, atualizar todos os campos, atualizar com campos vazios, etc.
    describe('Put em /editoras/id', () => {
        //test e it são a mesma coisa, test é mais usado para testes de unidade e it para testes de integração, mas ambos podem ser usados para ambos os tipos de teste, então é mais uma questão de preferência do que uma regra rígida
        test.each([ //esse é o laço de repetição para testar vários casos de atualização
            ['nome', { "nome": "Editora Teste Atualizada" }], //primeiro caso de teste, atualizar apenas o nome
            ['cidade', { "cidade": "Cidade Teste Atualizada" }], //segundo caso de teste, atualizar apenas a cidade
            ['email', { "email": "teste@teste.com.br" }], //terceiro caso de teste, atualizar apenas o email
        ])('Deve atualizar uma editora pelo campo %s', async (campo, param) => { //param é o parâmetro que vai ser passado para o teste, nesse caso é o objeto com o campo que vai ser atualizado


            //função Spyon para verificar se a função request foi chamada com o app como parâmetro, ou seja, se a requisição foi feita para o app correto
            const requisicao = { request };
            const spy = jest.spyOn(requisicao, 'request');

            await requisicao.request(app)
                .put(`/editoras/${idResposta}`)
                .send(param)
                .expect(204);

            expect(spy).toHaveBeenCalledWith(app); //verifica se a função request foi chamada com o app como parâmetro  

        });
    });

    describe('Delete em /editoras/id', () => {
        it('Deve deletar uma editora', async () => {
            await request(app)
                .delete(`/editoras/${idResposta}`)
                .expect(200);
        });
    });
}); 