# PIX Security Lab

Laboratório educacional para estudo da estrutura BR Code (PIX) e validação de integridade de payloads em ambiente local.

## Objetivo inicial

Construir um interpretador de PIX Copia e Cola que:

- Faça o parsing da estrutura TLV do padrão EMV/BR Code.
- Apresente os campos encontrados e seus valores.
- Identifique informações disponíveis no payload, como moeda, valor, recebedor e dados adicionais.
- Diferencie, quando possível, payloads estáticos e dinâmicos.
- Valide o CRC16 do payload.
- Informe limitações quando dados de uma cobrança dinâmica dependerem de consulta à instituição recebedora.

## Stack prevista

- Frontend: React + TypeScript.
- Backend: Node.js.
- Testes: testes unitários para parser TLV e CRC16.

## Segurança e escopo

- O analisador será inicialmente local e não iniciará pagamentos.
- Não será implementada adulteração de cobranças reais nem geração de códigos destinados a alterar pagamentos.
- Casos de teste usarão payloads sintéticos ou dados de sandbox autorizados.
- O resultado da análise não substitui a confirmação do pagamento no backend da loja nem a validação junto à instituição financeira.

## Primeiro módulo: BR Code Analyzer

1. Entrada de um payload de teste.
2. Parsing TLV com validação de comprimentos e limites.
3. Exibição dos campos em uma tabela.
4. Validação do CRC16/CCITT-FALSE conforme o perfil BR Code.
5. Mensagens claras para payload inválido, incompleto ou que exija consulta dinâmica.

## Status

Projeto iniciado. Nenhum código de processamento foi implementado ainda.
