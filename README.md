# Seu Batista Chopp e Lanches

Site institucional + cardápio digital para a lanchonete **Seu Batista Chopp e Lanches** de Marília-SP.

## Funcionalidades

- **Página Inicial**: Apresentação da lanchonete com destaques do cardápio
- **Cardápio Digital**: Navegação por categorias, busca, filtros e detalhes dos produtos
- **Pedido via WhatsApp**: Integração direta com WhatsApp para pedidos
- **Sobre**: História e valores da lanchonete
- **Avalie**: Formulário de feedback + link para avaliação no Google
- **Trabalhe Conosco**: Formulário de candidatura para vagas

### Preparado para o Futuro

- **Sistema de Pedidos Online**: Estrutura de carrinho pronta para evolução
- **Programa de Fidelidade**: Base para acúmulo de pontos por pedido

## Como Rodar

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd seu-batista

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Build para Produção

```bash
npm run build
npm start
```

## Estrutura do Projeto

```
src/
├── app/                    # Páginas (Next.js App Router)
│   ├── page.tsx           # Página inicial
│   ├── cardapio/          # Página do cardápio
│   ├── sobre/             # Página sobre
│   ├── avalie/            # Página de avaliação
│   ├── trabalhe-conosco/  # Página de vagas
│   └── api/               # APIs
│       ├── feedback/      # API de feedback
│       ├── contact/       # API de contato
│       └── job-application/ # API de candidaturas
├── components/            # Componentes React
│   ├── layout/           # Header, Footer, WhatsAppFAB
│   ├── menu/             # ProductCard, ProductModal, CategoryNav
│   └── ui/               # Button, Input, Modal, Badge, StarRating
├── config/               # Configurações
│   ├── site.config.ts    # Dados do negócio
│   └── loyalty.config.ts # Regras de fidelidade
├── data/                 # Dados estáticos
│   └── menu.ts           # Cardápio (categorias, produtos, adicionais)
├── lib/                  # Utilitários
│   └── order-utils.ts    # Funções para pedidos via WhatsApp
├── services/             # Serviços de negócio
│   ├── cart/             # Serviço de carrinho (futuro)
│   └── loyalty/          # Serviço de fidelidade (futuro)
└── types/                # TypeScript types
    ├── menu.ts           # Tipos do cardápio
    ├── cart.ts           # Tipos do carrinho
    └── loyalty.ts        # Tipos de fidelidade
```

## Configurações

### Dados do Negócio (`src/config/site.config.ts`)

Edite este arquivo para personalizar:

```typescript
export const siteConfig = {
  name: "Seu Batista Chopp e Lanches",
  phone: "1434223024",
  whatsapp: "551434223024",
  email: "Sseubatistalanches@gmail.com",
  address: { /* ... */ },
  hours: { /* ... */ },
  social: {
    instagram: "https://www.instagram.com/seubatistalanchespizza/",
    facebook: "https://www.facebook.com/..."
  },
  googleReviewLink: "https://...",
  // ...
};
```

### Cardápio (`src/data/menu.ts`)

Para adicionar/editar produtos:

```typescript
// Adicionar categoria
export const categories: Category[] = [
  {
    id: 'nova-categoria',
    name: 'Nova Categoria',
    icon: '🍕',
    order: 7,
    active: true,
  },
  // ...
];

// Adicionar produto
export const products: Product[] = [
  {
    id: 'novo-produto',
    categoryId: 'lanches',
    name: 'Novo Lanche',
    description: 'Descrição curta',
    fullDescription: 'Descrição completa...',
    price: 29.90,
    tags: ['novo'],
    modifierGroups: [ /* opções */ ],
    availableAddOns: ['bacon', 'queijo-extra'],
    available: true,
  },
  // ...
];
```

### Imagens dos Produtos

1. Coloque as imagens em `public/menu/`
2. Referencie no produto: `image: "/menu/nome-do-arquivo.jpg"`

## Fluxo de Pedido via WhatsApp

### Como Funciona Hoje

1. Cliente navega no cardápio
2. Clica em um produto para ver detalhes
3. Seleciona opções (tamanho, adicionais, etc.)
4. Clica em "Quero pedir"
5. WhatsApp abre com mensagem pré-preenchida contendo:
   - ID do pedido (ex: `SB-20240215-A1B2`)
   - Nome do produto
   - Quantidade
   - Opções selecionadas
   - Adicionais
   - Observações
   - Valor total

### Exemplo de Mensagem

```
🍔 *Novo Pedido - Seu Batista*

📋 *Pedido:* SB-20240215-A1B2

*Item:* X-Bacon
*Quantidade:* 2

*Opções:*
  • Tipo de Pão: Pão Australiano
  • Ponto da Carne: Ao Ponto

*Adicionais:*
  • Cheddar (x1)

*Observação:* Sem cebola

💰 *Total:* R$ 67,80

---
_Pedido feito pelo site_
```

## Programa de Fidelidade (Futuro)

### Configuração (`src/config/loyalty.config.ts`)

```typescript
export const loyaltyConfig = {
  rules: {
    reaisPerPoint: 10,      // R$10 = 1 ponto
    minimumOrderValue: 15,  // Mínimo para ganhar pontos
    rounding: 'floor',      // Arredondamento para baixo
  },
  rewards: [
    { id: 'reward-1', name: 'Lanche Básico', pointsCost: 10 },
    { id: 'reward-2', name: 'Pizza Brotinho', pointsCost: 25 },
    // ...
  ],
  tiers: [
    { name: 'Bronze', minPoints: 0 },
    { name: 'Prata', minPoints: 100 },
    { name: 'Ouro', minPoints: 300 },
    { name: 'Diamante', minPoints: 500 },
  ],
};
```

### Como Implementar

1. **Criar banco de dados** para clientes, pedidos e pontos
2. **Criar painel admin** para gerenciar pedidos
3. **Fluxo de confirmação**:
   - Cliente faz pedido via WhatsApp (orderId é gerado)
   - Atendente confirma no painel
   - Sistema registra pontos automaticamente

```typescript
import { registerOrderPoints } from '@/services/loyalty';

// Quando atendente confirma o pedido:
const result = registerOrderPoints(order, customer);
console.log(`Cliente ganhou ${result.pointsEarned} pontos!`);
```

## APIs

### POST /api/feedback
```json
{
  "name": "João",
  "rating": 5,
  "message": "Melhor lanche da cidade!",
  "wouldRecommend": true
}
```

### POST /api/job-application
```json
{
  "name": "Maria",
  "phone": "(14) 99999-9999",
  "email": "maria@email.com",
  "position": "atendente",
  "message": "Tenho experiência..."
}
```

### POST /api/contact
```json
{
  "name": "Pedro",
  "email": "pedro@email.com",
  "phone": "(14) 99999-9999",
  "message": "Gostaria de fazer uma reserva..."
}
```

**Nota**: Os dados são salvos em arquivos JSON em `/data/` (modo desenvolvimento). Para produção, conecte a um banco de dados.

## Evoluções Futuras

### 1. Sistema de Pedidos Online

A estrutura está pronta em `src/services/cart/`:

1. Implementar `CartContext` com `cartReducer`
2. Adicionar botão "Adicionar ao Carrinho" nos produtos
3. Criar página `/carrinho` com resumo
4. Criar página `/checkout` com formulário
5. Integrar gateway de pagamento (Stripe, PagSeguro, etc.)

### 2. Painel Administrativo

Criar área admin para:

- Gerenciar cardápio (CRUD de produtos)
- Visualizar/confirmar pedidos
- Gerenciar programa de fidelidade
- Ver feedbacks e candidaturas

### 3. Autenticação

Implementar login para:

- Clientes (consultar pontos, histórico)
- Administradores (painel)

### 4. Notificações

- Push notifications para status do pedido
- E-mail marketing
- SMS

## Deploy

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Outras Plataformas

O projeto é compatível com qualquer plataforma que suporte Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Licença

Projeto desenvolvido para Seu Batista Chopp e Lanches.

---

**Desenvolvido com ❤️ para a família Seu Batista**
