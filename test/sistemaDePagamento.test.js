import assert from 'node:assert';
import { ServicoDePagamento } from '../src/sistemaDePagamento.js';

describe(' Testes no Servico de Pagamento', function () {
  describe('pagamentos', function () {
    it('deve realizar pagamento com categoria cara quando valor for maior que 100', function () {
      const servicoDePagamento = new ServicoDePagamento();

      const pagamento = servicoDePagamento.pagar(
        '0987-7656-3475',
        'Vought',
        101.00
      );

      assert.deepStrictEqual(pagamento, {
        codigoBarras: '0987-7656-3475',
        empresa: 'Vought',
        valor: 101.00,
        categoria: 'cara'
      });
    });

    it('deve realizar pagamento com categoria padrão quando valor for menor ou igual a 100', function () {
      const servicoDePagamento = new ServicoDePagamento();

      const pagamento = servicoDePagamento.pagar(
        '1111-2222-3333',
        'Monstros SA',
        100
      );

      assert.deepStrictEqual(pagamento, {
        codigoBarras: '1111-2222-3333',
        empresa: 'Monstros SA',
        valor: 100,
        categoria: 'padrão'
      });
    });
  });

  describe('consultarUltimoPagamento', function () {
    it('deve retornar apenas o último pagamento realizado', function () {
      const servicoDePagamento = new ServicoDePagamento();

      servicoDePagamento.pagar('1111-2222-3333', 'Monstros SA', 80);
      servicoDePagamento.pagar('0909-0808-1234', 'Vought', 234.56);

      const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();

      assert.deepStrictEqual(ultimoPagamento, {
        codigoBarras: '0909-0808-1234',
        empresa: 'Vought',
        valor: 234.56,
        categoria: 'cara'
      });
    });

    it('deve armazenar o pagamento realizado na lista de pagamentos', function () {
       const servico = new ServicoDePagamento();

       const pagamento = servico.pagar('123', 'Vought', 150);

        assert.deepStrictEqual(servico.pagamentos[0], pagamento);
    });
    

  it('deve manter todos os pagamentos realizados na lista', function () {
      const servico = new ServicoDePagamento();

      servico.pagar('111', 'Monstros SA', 80);
      servico.pagar('222', 'Vought', 150);
      servico.pagar('333', 'Tio joão', 50);

      assert.strictEqual(servico.pagamentos.length, 3);
    });
    
     it('deve retornar undefined quando não houver pagamentos', function () {
      const servico = new ServicoDePagamento();

      const ultimoPagamento = servico.consultarUltimoPagamento();

      assert.strictEqual(ultimoPagamento, undefined);
    });

  });
});