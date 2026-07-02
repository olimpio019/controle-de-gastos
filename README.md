# Controle de Gastos

App financeiro pessoal para controlar **gastos fixos** e **gastos variáveis**, 100% compatível com deploy na [Vercel](https://vercel.com).

## Gastos fixos (pré-configurados)

- Cartão de Crédito
- Acordo CLL
- Plano de Celular

## Gastos variáveis

Adicione despesas que mudam de mês para mês (alimentação, transporte, lazer, etc.).

## Funcionalidades

- Dashboard com resumo mensal
- Navegação entre meses
- Persistência local no navegador (localStorage)
- Interface responsiva em português (BRL)

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

### Opção 1 — CLI

```bash
npm i -g vercel
vercel
```

### Opção 2 — GitHub

1. Envie o repositório para o GitHub
2. Acesse [vercel.com/new](https://vercel.com/new)
3. Importe o repositório
4. A Vercel detecta Next.js automaticamente — clique em **Deploy**

Nenhuma variável de ambiente é necessária.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- localStorage (client-side)
