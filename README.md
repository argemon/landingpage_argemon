# Edson Argemon — Portfólio de engenharia de software

[Visite o portfólio](https://edsonargemon.vercel.app) · [LinkedIn](https://linkedin.com/in/edson-argemon) · [E-mail](mailto:edson_argemon@hotmail.com)

Sou engenheiro de software com registro ativo no CREA (nº 1323515860), especializado em backend com C# e .NET. Concluí a pós-graduação em Arquitetura de Software pela Uniderp em dezembro de 2026. Neste portfólio, apresento os sistemas em que trabalhei, os problemas que encontrei e as decisões técnicas que tomei. A página está disponível em português, inglês e espanhol.

## Projetos apresentados

O primeiro projeto é o **Sistema de Gestão de Pedidos (OMS) da FEMSA**, em que atuo pela Amaris Consulting. A plataforma reúne pedidos de vários canais de venda e acompanha cada pedido da captura à integração com sistemas como o SAP. Meu trabalho inclui desenvolver APIs em .NET, processar pedidos de forma assíncrona com Azure Service Bus e investigar latência e consumo de unidades de requisição no Azure Cosmos DB.

Na sequência, a página apresenta o **Sistema de Folha de Pagamento**, a **Plataforma de Análise de Preços** e o **Sistema de Gestão de Solicitações**.

## Como a página está organizada

Após a apresentação inicial e o resumo profissional, vêm a experiência e os projetos. Em seguida, a página reúne tecnologias, resultados, formação e certificações. A seção de contato encerra o percurso antes do rodapé.

## Onde atualizar o conteúdo

| Para alterar | Consulte |
| --- | --- |
| Ordem e composição das seções | [app/page.tsx](app/page.tsx) |
| Textos da interface, biografia e conteúdo traduzido | [lib/i18n.tsx](lib/i18n.tsx) |
| Experiências e projetos cadastrados no CMS | [.v0-cms/experience](.v0-cms/experience) e [.v0-cms/projects](.v0-cms/projects) |
| Campos das coleções do CMS | [v0-cms.config.ts](v0-cms.config.ts) |
| Apresentação e ordem dos projetos | [components/projects.tsx](components/projects.tsx) |
| Links de contato | [components/contact.tsx](components/contact.tsx) |

## Desenvolvimento local

O projeto usa Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 e v0-cms. Na raiz do repositório, instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para executar a versão de produção localmente, use `npm run build` e depois `npm start`.
