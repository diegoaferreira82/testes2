import { describe, expect, it, jest } from '@jest/globals';
import Editora from '../../models/editora';

describe('Testes para a classe Editora', () => {
    const objetoEditora = {
        nome: 'CDC',
        cidade: 'Sao Paulo',
        email: 'c@c.com',
    };

    //it é inicio de um teste. Contem a instanciação ou atribuição de propriedade e depois o expect.
    it('Deve criar uma nova editora', async () => {
        const editora = new Editora(objetoEditora);
        //forma de comparação entre objetos cfe documentação do jest
        expect(editora).toEqual(expect.objectContaining(objetoEditora));
    });

    //testa o método salvar da classe Editora. O teste é pulado por conta do banco de dados, mas a estrutura do teste está correta.
    it.skip('Deve salvar uma editora', async () => {
        const editora = new Editora(objetoEditora);
        const resposta = await editora.salvar();
        const retornado = await Editora.pegarPeloId(resposta.id);
        expect(retornado).toEqual(expect.objectContaining({
            id: expect.any(Number),
            ...objetoEditora, //espalha as propriedades do objetoEditora aqui
            created_at: expect.any(String),
            updated_at: expect.any(String),
        }));
    });

    it('Deve fazer uma chamada SIMULADA ao banco de dados', async () => {
        const editora = new Editora(objetoEditora);
        editora.salvar = () => {
            console.log("Editora salva no BD");
        }
        //no jest existem os MOCKS, que são funções simuladas. O jest.fn() é uma função que cria um mock. O mock é uma função que simula o comportamento de uma função real. O mock pode ser usado para testar se uma função foi chamada, quantas vezes foi chamada, com quais argumentos foi chamada, etc.
        editora.salvar = jest.fn().mockReturnValue({
            id: 10, //simula o id gerado pelo banco de dados
            nome: 'CDC',
            cidade: 'Sao Paulo',
            email: 'c@c.com',
            created_at: '2022-10-01',
            updated_at: '2022-10-01',
        }); //transforma a função salvar em um mock
        const retorno = editora.salvar();

        expect(retorno).toEqual(expect.objectContaining({
            id: expect.any(Number),
            ...objetoEditora, //espalha as propriedades do objetoEditora aqui
            created_at: expect.any(String),
            updated_at: expect.any(String),
        })
        );
    });
});
