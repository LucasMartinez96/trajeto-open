# Trajeto Open

Ferramenta aberta de demonstração para planejamento de transporte escolar.

[English](README.en.md) · [Licença MIT](LICENSE) · [Segurança](SECURITY.md)

## Propósito

Apoiar pequenos operadores e desenvolvedores brasileiros na organização de rotas, capacidade e presença por viagem. Esta edição comunitária independente é uma prova de conceito, em desenvolvimento, inspirada no projeto Trajeto. Não contém o código, a infraestrutura nem os dados da edição privada.

## O que já funciona

- Planejamento de capacidade com contagem de passageiros por parada.
- Simulação de presença com identificadores fictícios.
- Validação de entradas, capacidade e estados de presença.
- Interface local em português, sem dependências externas, sem transmissão de dados e sem armazenamento persistente.

## Executar

Abra `index.html` em um navegador moderno. Para testes (Node.js 22+):

```sh
node --test tests/*.test.cjs
```

Não é necessário instalar dependências ou configurar contas.

## Estado e impacto

Versão inicial experimental. Ainda não há métricas verificadas de adoção, downloads ou impacto. O objetivo é reduzir barreiras de acesso a ferramentas de organização. Não é um sistema homologado para uso real, monitoramento de crianças, navegação ou decisões de segurança.

## Próximos passos

- Melhorar acessibilidade e documentação.
- Validar necessidades com operadores, sem coletar informações pessoais.
- Desenvolver módulos independentes com revisão de privacidade e segurança.
- Receber contribuições e feedback da comunidade.

Veja [CONTRIBUTING.md](CONTRIBUTING.md). Autoria: Lucas Martinez.
