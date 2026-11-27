# LabPanel — Laboratório & Diagnósticos / HTML

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Painel administrativo HTML + Tailwind para o nicho "Laboratório & Diagnósticos". Dashboard com KPIs do segmento, sidebar do nicho, páginas de listagem (Requisições, Pacientes, Exames, Amostras) com dados mock pt-BR, dark mode e layout responsivo. Mesmo design da família Tailwind Admin, adaptado ao vertical.

## Destaques

- Admin HTML + Tailwind CSS 4 (mesmo visual da família)
- Dashboard com KPIs/gráfico do nicho Laboratório & Diagnósticos
- Páginas de listagem: Requisições, Pacientes, Exames, Amostras
- Sidebar do nicho + dark mode + responsivo
- Dados mock pt-BR realistas

## Telas em destaque

- Dashboard: KPIs e gráfico do nicho
- Listagens: Tabelas com filtros e badges
- Login: Auth + tema claro/escuro

## Stack

- HTML5
- Alpine.js
- Tailwind CSS 4
- Vite

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `admin@labpanel.com.br` / `admin123`
- `biomedico@labpanel.com.br` / `bio123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.
Gera as páginas e assets otimizados em `dist/`. Os arquivos HTML também funcionam servidos direto por qualquer servidor estático.

## Estrutura do projeto

```
30 HTML pages at the root
assets/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias. Todas são gratuitas:

- React 19: https://github.com/danilo62x/laboratory-admin-react
- Vue 3: https://github.com/danilo62x/laboratory-admin-vue3
- Angular 19: https://github.com/danilo62x/laboratory-admin-angular
- Laravel 11 + Filament v3: https://github.com/danilo62x/laboratory-admin-laravel

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
