/**
 * Dados do cardápio - Seu Batista Chopp e Lanches
 *
 * COMO EDITAR:
 * 1. Categorias: Adicione/remova em `categories`
 * 2. Produtos: Adicione/remova em `products` (vincule ao categoryId)
 * 3. Adicionais: Configure em `addOns`
 * 4. Tags: Defina badges em `tags`
 *
 * IMAGENS:
 * - Coloque as imagens em /public/menu/
 * - Referencie como "/menu/nome-do-arquivo.jpg"
 */

import { Menu, Category, Product, AddOn, Tag } from '@/types/menu';

export const tags: Tag[] = [
  { id: 'mais-pedido', label: 'Mais Pedido', color: '#E63946' },
  { id: 'novo', label: 'Novo', color: '#2A9D8F' },
  { id: 'vegetariano', label: 'Vegetariano', color: '#4CAF50' },
  { id: 'vegano', label: 'Vegano', color: '#8BC34A' },
  { id: 'sem-gluten', label: 'Sem Glúten', color: '#FF9800' },
  { id: 'apimentado', label: 'Apimentado', color: '#F44336', icon: '🌶️' },
  { id: 'promocao', label: 'Promoção', color: '#9C27B0' },
  { id: 'destaque', label: 'Destaque', color: '#FFD700' },
  { id: 'sem-lactose', label: 'Sem Lactose', color: '#00BCD4' },
];

export const categories: Category[] = [
  {
    id: 'lanches',
    name: 'Lanches',
    description: 'Nossos hambúrgueres artesanais',
    icon: '🍔',
    order: 1,
    active: true,
  },
  {
    id: 'pizzas',
    name: 'Pizzas',
    description: 'Pizzas tradicionais e especiais',
    icon: '🍕',
    order: 2,
    active: true,
  },
  {
    id: 'porcoes',
    name: 'Porções',
    description: 'Para compartilhar',
    icon: '🍟',
    order: 3,
    active: true,
  },
  {
    id: 'chopp-bebidas',
    name: 'Chopp e Bebidas',
    description: 'Chopp gelado e bebidas',
    icon: '🍺',
    order: 4,
    active: true,
  },
  {
    id: 'combos',
    name: 'Combos',
    description: 'Combos especiais',
    icon: '⭐',
    order: 5,
    active: true,
  },
  {
    id: 'sobremesas',
    name: 'Sobremesas',
    description: 'Doces e sobremesas',
    icon: '🍰',
    order: 6,
    active: true,
  },
];

export const addOns: AddOn[] = [
  // Proteínas
  { id: 'bacon', name: 'Bacon', price: 5.00, category: 'proteinas', maxQuantity: 3, available: true },
  { id: 'ovo', name: 'Ovo', price: 3.00, category: 'proteinas', maxQuantity: 2, available: true },
  { id: 'hamburguer-extra', name: 'Hambúrguer Extra', price: 10.00, category: 'proteinas', maxQuantity: 2, available: true },
  { id: 'frango', name: 'Frango Desfiado', price: 6.00, category: 'proteinas', maxQuantity: 2, available: true },
  { id: 'calabresa', name: 'Calabresa', price: 5.00, category: 'proteinas', maxQuantity: 2, available: true },

  // Queijos
  { id: 'queijo-extra', name: 'Queijo Extra', price: 4.00, category: 'queijos', maxQuantity: 3, available: true },
  { id: 'cheddar', name: 'Cheddar', price: 5.00, category: 'queijos', maxQuantity: 2, available: true },
  { id: 'catupiry', name: 'Catupiry', price: 5.00, category: 'queijos', maxQuantity: 2, available: true },
  { id: 'gorgonzola', name: 'Gorgonzola', price: 7.00, category: 'queijos', maxQuantity: 2, available: true },

  // Vegetais e outros
  { id: 'cebola-caramelizada', name: 'Cebola Caramelizada', price: 4.00, category: 'vegetais', maxQuantity: 2, available: true },
  { id: 'champignon', name: 'Champignon', price: 6.00, category: 'vegetais', maxQuantity: 2, available: true },
  { id: 'jalapeno', name: 'Jalapeño', price: 4.00, category: 'vegetais', maxQuantity: 2, available: true },
  { id: 'rucula', name: 'Rúcula', price: 3.00, category: 'vegetais', maxQuantity: 2, available: true },

  // Molhos
  { id: 'molho-especial', name: 'Molho Especial da Casa', price: 3.00, category: 'molhos', maxQuantity: 2, available: true },
  { id: 'barbecue', name: 'Molho Barbecue', price: 2.00, category: 'molhos', maxQuantity: 2, available: true },
  { id: 'maionese-temperada', name: 'Maionese Temperada', price: 2.00, category: 'molhos', maxQuantity: 2, available: true },
];

export const products: Product[] = [
  // ============ LANCHES ============
  {
    id: 'x-burguer',
    categoryId: 'lanches',
    name: 'X-Burguer',
    description: 'Pão, hambúrguer artesanal 150g, queijo, alface, tomate e maionese',
    fullDescription: 'Nosso clássico X-Burguer com hambúrguer artesanal de 150g de carne bovina selecionada, queijo prato derretido, alface americana crocante, tomate fresco e nossa maionese especial. Servido no pão de brioche quentinho.',
    price: 22.90,
    tags: [],
    modifierGroups: [
      {
        id: 'pao-xburguer',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
          { id: 'pao-integral', name: 'Pão Integral', priceAdjustment: 1, available: true },
        ],
      },
      {
        id: 'ponto-carne',
        name: 'Ponto da Carne',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'bem-passado', name: 'Bem Passado', priceAdjustment: 0, default: true, available: true },
          { id: 'ao-ponto', name: 'Ao Ponto', priceAdjustment: 0, available: true },
          { id: 'mal-passado', name: 'Mal Passado', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'ovo', 'queijo-extra', 'cheddar', 'catupiry', 'cebola-caramelizada', 'molho-especial', 'barbecue'],
    available: true,
    preparationTime: 15,
    ingredients: ['Pão brioche', 'Hambúrguer 150g', 'Queijo prato', 'Alface', 'Tomate', 'Maionese'],
  },
  {
    id: 'x-bacon',
    categoryId: 'lanches',
    name: 'X-Bacon',
    description: 'Pão, hambúrguer 150g, bacon crocante, queijo, alface, tomate e maionese',
    fullDescription: 'O favorito da casa! Hambúrguer artesanal de 150g com generosa porção de bacon crocante, queijo prato derretido, alface, tomate e maionese especial.',
    price: 28.90,
    tags: ['mais-pedido'],
    modifierGroups: [
      {
        id: 'pao-xbacon',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
          { id: 'pao-integral', name: 'Pão Integral', priceAdjustment: 1, available: true },
        ],
      },
      {
        id: 'ponto-carne-bacon',
        name: 'Ponto da Carne',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'bem-passado', name: 'Bem Passado', priceAdjustment: 0, default: true, available: true },
          { id: 'ao-ponto', name: 'Ao Ponto', priceAdjustment: 0, available: true },
          { id: 'mal-passado', name: 'Mal Passado', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'ovo', 'queijo-extra', 'cheddar', 'catupiry', 'cebola-caramelizada', 'molho-especial', 'barbecue'],
    available: true,
    preparationTime: 15,
    ingredients: ['Pão brioche', 'Hambúrguer 150g', 'Bacon', 'Queijo prato', 'Alface', 'Tomate', 'Maionese'],
  },
  {
    id: 'x-tudo',
    categoryId: 'lanches',
    name: 'X-Tudo',
    description: 'O mais completo! Hambúrguer, bacon, ovo, presunto, queijo, salada e molhos',
    fullDescription: 'Para quem quer tudo! Hambúrguer artesanal de 180g, bacon crocante, ovo, presunto, queijo prato, alface, tomate, cebola, milho, ervilha, batata palha e nossos molhos especiais.',
    price: 35.90,
    tags: ['destaque'],
    modifierGroups: [
      {
        id: 'pao-xtudo',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
        ],
      },
      {
        id: 'ponto-carne-tudo',
        name: 'Ponto da Carne',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'bem-passado', name: 'Bem Passado', priceAdjustment: 0, default: true, available: true },
          { id: 'ao-ponto', name: 'Ao Ponto', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['hamburguer-extra', 'bacon', 'queijo-extra', 'cheddar', 'catupiry', 'gorgonzola'],
    available: true,
    preparationTime: 20,
    servings: 'Serve 1-2 pessoas',
  },
  {
    id: 'x-salada',
    categoryId: 'lanches',
    name: 'X-Salada',
    description: 'Lanche leve com hambúrguer, queijo e salada completa',
    fullDescription: 'Opção mais leve! Hambúrguer artesanal de 150g, queijo prato, alface americana, tomate, cebola roxa e maionese light.',
    price: 24.90,
    tags: [],
    modifierGroups: [
      {
        id: 'pao-xsalada',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-integral', name: 'Pão Integral', priceAdjustment: 1, available: true },
        ],
      },
    ],
    availableAddOns: ['ovo', 'queijo-extra', 'rucula', 'cebola-caramelizada'],
    available: true,
    preparationTime: 12,
  },
  {
    id: 'x-egg',
    categoryId: 'lanches',
    name: 'X-Egg',
    description: 'Hambúrguer com ovo, queijo derretido e salada',
    fullDescription: 'Clássico com ovo! Hambúrguer artesanal de 150g, ovo com gema mole (ou bem passado), queijo prato derretido, alface, tomate e maionese.',
    price: 25.90,
    tags: [],
    modifierGroups: [
      {
        id: 'pao-xegg',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
        ],
      },
      {
        id: 'ponto-ovo',
        name: 'Ponto do Ovo',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'gema-mole', name: 'Gema Mole', priceAdjustment: 0, default: true, available: true },
          { id: 'gema-dura', name: 'Gema Dura', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'queijo-extra', 'cheddar', 'ovo', 'molho-especial'],
    available: true,
    preparationTime: 15,
  },
  {
    id: 'x-frango',
    categoryId: 'lanches',
    name: 'X-Frango',
    description: 'Filé de frango grelhado, queijo, salada e maionese temperada',
    fullDescription: 'Delicioso filé de frango grelhado, queijo prato, alface, tomate e nossa maionese temperada especial. Opção mais leve e saborosa!',
    price: 26.90,
    tags: [],
    modifierGroups: [
      {
        id: 'pao-xfrango',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-integral', name: 'Pão Integral', priceAdjustment: 1, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'queijo-extra', 'cheddar', 'catupiry', 'rucula'],
    available: true,
    preparationTime: 18,
  },
  {
    id: 'x-calabresa',
    categoryId: 'lanches',
    name: 'X-Calabresa',
    description: 'Calabresa acebolada, queijo derretido e molho especial',
    fullDescription: 'Calabresa artesanal acebolada na chapa, queijo prato derretido, alface, tomate e molho especial da casa. Um sabor único!',
    price: 27.90,
    tags: ['novo'],
    modifierGroups: [
      {
        id: 'pao-xcalabresa',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'ovo', 'queijo-extra', 'cheddar', 'jalapeno'],
    available: true,
    preparationTime: 15,
  },
  {
    id: 'vegetariano',
    categoryId: 'lanches',
    name: 'Veggie Burguer',
    description: 'Hambúrguer de grão-de-bico, queijo, salada completa',
    fullDescription: 'Hambúrguer artesanal de grão-de-bico e legumes (150g), queijo prato (ou vegano), alface, tomate, cebola roxa, rúcula e maionese vegana.',
    price: 28.90,
    tags: ['vegetariano'],
    modifierGroups: [
      {
        id: 'pao-veggie',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-integral', name: 'Pão Integral', priceAdjustment: 1, available: true },
        ],
      },
      {
        id: 'queijo-veggie',
        name: 'Tipo de Queijo',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'queijo-prato', name: 'Queijo Prato', priceAdjustment: 0, default: true, available: true },
          { id: 'queijo-vegano', name: 'Queijo Vegano', priceAdjustment: 3, available: true },
        ],
      },
    ],
    availableAddOns: ['champignon', 'cebola-caramelizada', 'rucula', 'queijo-extra'],
    available: true,
    preparationTime: 18,
  },
  {
    id: 'duplo-bacon',
    categoryId: 'lanches',
    name: 'Duplo Bacon',
    description: 'Dois hambúrgueres, dobro de bacon e cheddar cremoso',
    fullDescription: 'Para os amantes de bacon! Dois hambúrgueres de 120g, generosa porção dupla de bacon crocante, cheddar cremoso, cebola caramelizada e molho barbecue.',
    price: 42.90,
    tags: ['mais-pedido', 'destaque'],
    modifierGroups: [
      {
        id: 'pao-duplo',
        name: 'Tipo de Pão',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pao-brioche', name: 'Pão Brioche', priceAdjustment: 0, default: true, available: true },
          { id: 'pao-australiano', name: 'Pão Australiano', priceAdjustment: 2, available: true },
        ],
      },
    ],
    availableAddOns: ['hamburguer-extra', 'bacon', 'cheddar', 'gorgonzola', 'jalapeno'],
    available: true,
    preparationTime: 20,
    servings: 'Serve 1-2 pessoas',
  },

  // ============ PIZZAS ============
  {
    id: 'pizza-mussarela',
    categoryId: 'pizzas',
    name: 'Pizza Mussarela',
    description: 'Clássica com muito queijo mussarela e orégano',
    fullDescription: 'Nossa pizza clássica com generosa camada de queijo mussarela de qualidade, molho de tomate artesanal e orégano. Massa fina e crocante.',
    price: 45.90,
    tags: [],
    modifierGroups: [
      {
        id: 'tamanho-pizza-mussarela',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-mussarela',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
          { id: 'borda-cheddar', name: 'Recheada Cheddar', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'calabresa', 'catupiry', 'cheddar'],
    available: true,
    preparationTime: 25,
  },
  {
    id: 'pizza-calabresa',
    categoryId: 'pizzas',
    name: 'Pizza Calabresa',
    description: 'Calabresa fatiada, cebola e azeitonas',
    fullDescription: 'Pizza com calabresa artesanal fatiada, cebola, azeitonas pretas, queijo mussarela e orégano. Um clássico que nunca decepciona!',
    price: 48.90,
    tags: ['mais-pedido'],
    modifierGroups: [
      {
        id: 'tamanho-pizza-calabresa',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-calabresa',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
          { id: 'borda-cheddar', name: 'Recheada Cheddar', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'cebola-caramelizada', 'jalapeno'],
    available: true,
    preparationTime: 25,
  },
  {
    id: 'pizza-frango-catupiry',
    categoryId: 'pizzas',
    name: 'Pizza Frango c/ Catupiry',
    description: 'Frango desfiado temperado com catupiry cremoso',
    fullDescription: 'Deliciosa pizza com frango desfiado temperado, catupiry original cremoso, milho verde, mussarela e orégano. A mais pedida!',
    price: 52.90,
    tags: ['mais-pedido', 'destaque'],
    modifierGroups: [
      {
        id: 'tamanho-pizza-frango',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-frango',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
          { id: 'borda-cheddar', name: 'Recheada Cheddar', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'catupiry', 'cheddar'],
    available: true,
    preparationTime: 25,
  },
  {
    id: 'pizza-portuguesa',
    categoryId: 'pizzas',
    name: 'Pizza Portuguesa',
    description: 'Presunto, ovos, cebola, azeitonas e pimentão',
    fullDescription: 'A tradicional portuguesa com presunto, ovos, cebola, azeitonas, pimentão, ervilha, mussarela e orégano.',
    price: 52.90,
    tags: [],
    modifierGroups: [
      {
        id: 'tamanho-pizza-portuguesa',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-portuguesa',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
          { id: 'borda-cheddar', name: 'Recheada Cheddar', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'calabresa'],
    available: true,
    preparationTime: 28,
  },
  {
    id: 'pizza-4-queijos',
    categoryId: 'pizzas',
    name: 'Pizza 4 Queijos',
    description: 'Mussarela, provolone, parmesão e gorgonzola',
    fullDescription: 'Para os amantes de queijo! Combinação perfeita de mussarela, provolone, parmesão e gorgonzola. Sabor intenso e marcante.',
    price: 55.90,
    tags: ['destaque'],
    modifierGroups: [
      {
        id: 'tamanho-pizza-4queijos',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-4queijos',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['gorgonzola', 'catupiry'],
    available: true,
    preparationTime: 25,
  },
  {
    id: 'pizza-bacon',
    categoryId: 'pizzas',
    name: 'Pizza de Bacon',
    description: 'Bacon crocante, mussarela e cebola caramelizada',
    fullDescription: 'Pizza irresistível com bacon crocante em cubos, mussarela, cebola caramelizada e molho barbecue especial.',
    price: 54.90,
    tags: ['novo'],
    modifierGroups: [
      {
        id: 'tamanho-pizza-bacon',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-bacon',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-cheddar', name: 'Recheada Cheddar', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'cheddar', 'jalapeno'],
    available: true,
    preparationTime: 25,
  },
  {
    id: 'pizza-margherita',
    categoryId: 'pizzas',
    name: 'Pizza Margherita',
    description: 'Tomate, mussarela de búfala e manjericão fresco',
    fullDescription: 'A clássica italiana! Molho de tomate San Marzano, mussarela de búfala, tomates frescos, manjericão fresco e azeite extra virgem.',
    price: 49.90,
    tags: ['vegetariano'],
    modifierGroups: [
      {
        id: 'tamanho-pizza-margherita',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'brotinho', name: 'Brotinho (4 fatias)', priceAdjustment: -15, available: true },
          { id: 'media', name: 'Média (6 fatias)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (8 fatias)', priceAdjustment: 15, available: true },
          { id: 'familia', name: 'Família (12 fatias)', priceAdjustment: 30, available: true },
        ],
      },
      {
        id: 'borda-pizza-margherita',
        name: 'Borda',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'borda-tradicional', name: 'Tradicional', priceAdjustment: 0, default: true, available: true },
          { id: 'borda-catupiry', name: 'Recheada Catupiry', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: ['rucula', 'champignon'],
    available: true,
    preparationTime: 22,
  },

  // ============ PORÇÕES ============
  {
    id: 'batata-frita',
    categoryId: 'porcoes',
    name: 'Batata Frita',
    description: 'Porção generosa de batata frita crocante',
    fullDescription: 'Batatas selecionadas, cortadas em palito e fritas na hora. Crocantes por fora, macias por dentro. Acompanha sachês de ketchup e maionese.',
    price: 25.90,
    tags: ['mais-pedido'],
    modifierGroups: [
      {
        id: 'tamanho-batata',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pequena', name: 'Pequena (200g)', priceAdjustment: -8, available: true },
          { id: 'media', name: 'Média (350g)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (500g)', priceAdjustment: 10, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'cheddar', 'catupiry'],
    available: true,
    preparationTime: 12,
    servings: 'Serve 2-3 pessoas',
  },
  {
    id: 'batata-cheddar-bacon',
    categoryId: 'porcoes',
    name: 'Batata com Cheddar e Bacon',
    description: 'Batata frita coberta com cheddar cremoso e bacon',
    fullDescription: 'Nossa batata frita crocante coberta generosamente com cheddar cremoso derretido e bacon crocante em cubos. Irresistível!',
    price: 35.90,
    tags: ['destaque'],
    modifierGroups: [
      {
        id: 'tamanho-batata-cheddar',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'media', name: 'Média (350g)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (500g)', priceAdjustment: 12, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'cheddar', 'jalapeno'],
    available: true,
    preparationTime: 15,
    servings: 'Serve 2-4 pessoas',
  },
  {
    id: 'onion-rings',
    categoryId: 'porcoes',
    name: 'Onion Rings',
    description: 'Anéis de cebola empanados e crocantes',
    fullDescription: 'Anéis de cebola selecionados, empanados em massa especial e fritos até dourar. Acompanha molho barbecue.',
    price: 28.90,
    tags: [],
    modifierGroups: [],
    availableAddOns: ['cheddar', 'barbecue'],
    available: true,
    preparationTime: 12,
    servings: 'Serve 2-3 pessoas',
  },
  {
    id: 'porcao-calabresa',
    categoryId: 'porcoes',
    name: 'Porção de Calabresa',
    description: 'Calabresa acebolada na chapa',
    fullDescription: 'Calabresa artesanal fatiada e grelhada na chapa com cebola. Acompanha pão de alho.',
    price: 38.90,
    tags: [],
    modifierGroups: [],
    availableAddOns: ['queijo-extra', 'jalapeno'],
    available: true,
    preparationTime: 15,
    servings: 'Serve 2-3 pessoas',
  },
  {
    id: 'frango-frito',
    categoryId: 'porcoes',
    name: 'Frango Frito',
    description: 'Pedaços de frango empanados e crocantes',
    fullDescription: 'Pedaços de frango temperados, empanados em farinha especial e fritos até dourar. Servido com molho especial da casa.',
    price: 42.90,
    tags: [],
    modifierGroups: [
      {
        id: 'tamanho-frango',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'media', name: 'Média (400g)', priceAdjustment: 0, default: true, available: true },
          { id: 'grande', name: 'Grande (600g)', priceAdjustment: 15, available: true },
        ],
      },
    ],
    availableAddOns: ['molho-especial', 'barbecue'],
    available: true,
    preparationTime: 18,
    servings: 'Serve 2-4 pessoas',
  },
  {
    id: 'porcao-mista',
    categoryId: 'porcoes',
    name: 'Porção Mista',
    description: 'Batata frita, onion rings e frango frito',
    fullDescription: 'Combinação perfeita! Batata frita, onion rings e pedaços de frango frito. Acompanha três molhos.',
    price: 52.90,
    tags: ['destaque'],
    modifierGroups: [],
    availableAddOns: ['cheddar', 'catupiry', 'bacon'],
    available: true,
    preparationTime: 20,
    servings: 'Serve 3-4 pessoas',
  },

  // ============ CHOPP E BEBIDAS ============
  {
    id: 'chopp-pilsen',
    categoryId: 'chopp-bebidas',
    name: 'Chopp Pilsen',
    description: 'Chopp claro, leve e refrescante',
    fullDescription: 'Nosso chopp pilsen artesanal, servido na temperatura ideal. Leve, refrescante e com espuma cremosa.',
    price: 12.90,
    tags: ['mais-pedido'],
    modifierGroups: [
      {
        id: 'tamanho-chopp-pilsen',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: '300ml', name: 'Tulipa (300ml)', priceAdjustment: 0, default: true, available: true },
          { id: '500ml', name: 'Caneca (500ml)', priceAdjustment: 5, available: true },
          { id: '1l', name: 'Torre (1L)', priceAdjustment: 15, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 2,
  },
  {
    id: 'chopp-escuro',
    categoryId: 'chopp-bebidas',
    name: 'Chopp Escuro',
    description: 'Chopp escuro, encorpado e maltado',
    fullDescription: 'Chopp escuro artesanal com notas de café e caramelo. Mais encorpado e com amargor equilibrado.',
    price: 14.90,
    tags: [],
    modifierGroups: [
      {
        id: 'tamanho-chopp-escuro',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: '300ml', name: 'Tulipa (300ml)', priceAdjustment: 0, default: true, available: true },
          { id: '500ml', name: 'Caneca (500ml)', priceAdjustment: 5, available: true },
          { id: '1l', name: 'Torre (1L)', priceAdjustment: 15, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 2,
  },
  {
    id: 'refrigerante-lata',
    categoryId: 'chopp-bebidas',
    name: 'Refrigerante Lata',
    description: 'Coca-Cola, Guaraná, Sprite ou Fanta',
    fullDescription: 'Refrigerante em lata 350ml gelado. Opções: Coca-Cola, Coca-Cola Zero, Guaraná Antarctica, Sprite ou Fanta Laranja.',
    price: 7.90,
    tags: [],
    modifierGroups: [
      {
        id: 'sabor-refri',
        name: 'Sabor',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'coca', name: 'Coca-Cola', priceAdjustment: 0, default: true, available: true },
          { id: 'coca-zero', name: 'Coca-Cola Zero', priceAdjustment: 0, available: true },
          { id: 'guarana', name: 'Guaraná Antarctica', priceAdjustment: 0, available: true },
          { id: 'sprite', name: 'Sprite', priceAdjustment: 0, available: true },
          { id: 'fanta', name: 'Fanta Laranja', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 1,
  },
  {
    id: 'refrigerante-2l',
    categoryId: 'chopp-bebidas',
    name: 'Refrigerante 2L',
    description: 'Coca-Cola ou Guaraná 2 litros',
    fullDescription: 'Refrigerante 2 litros para a família. Coca-Cola, Coca-Cola Zero ou Guaraná Antarctica.',
    price: 15.90,
    tags: [],
    modifierGroups: [
      {
        id: 'sabor-refri-2l',
        name: 'Sabor',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'coca-2l', name: 'Coca-Cola', priceAdjustment: 0, default: true, available: true },
          { id: 'coca-zero-2l', name: 'Coca-Cola Zero', priceAdjustment: 0, available: true },
          { id: 'guarana-2l', name: 'Guaraná Antarctica', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 1,
  },
  {
    id: 'suco-natural',
    categoryId: 'chopp-bebidas',
    name: 'Suco Natural',
    description: 'Suco natural da fruta (500ml)',
    fullDescription: 'Suco natural feito na hora. Sabores: Laranja, Limão, Maracujá ou Abacaxi. Servido com gelo.',
    price: 12.90,
    tags: [],
    modifierGroups: [
      {
        id: 'sabor-suco',
        name: 'Sabor',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'laranja', name: 'Laranja', priceAdjustment: 0, default: true, available: true },
          { id: 'limao', name: 'Limão', priceAdjustment: 0, available: true },
          { id: 'maracuja', name: 'Maracujá', priceAdjustment: 0, available: true },
          { id: 'abacaxi', name: 'Abacaxi', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 5,
  },
  {
    id: 'agua',
    categoryId: 'chopp-bebidas',
    name: 'Água Mineral',
    description: 'Com ou sem gás (500ml)',
    fullDescription: 'Água mineral 500ml, gelada.',
    price: 5.00,
    tags: [],
    modifierGroups: [
      {
        id: 'tipo-agua',
        name: 'Tipo',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'sem-gas', name: 'Sem Gás', priceAdjustment: 0, default: true, available: true },
          { id: 'com-gas', name: 'Com Gás', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 1,
  },

  // ============ COMBOS ============
  {
    id: 'combo-tradicional',
    categoryId: 'combos',
    name: 'Combo Tradicional',
    description: 'X-Burguer + Batata Média + Refrigerante',
    fullDescription: 'Nosso combo mais pedido! X-Burguer clássico com batata frita média e refrigerante lata. Economia garantida!',
    price: 39.90,
    originalPrice: 46.70,
    tags: ['mais-pedido', 'promocao'],
    modifierGroups: [
      {
        id: 'refri-combo-trad',
        name: 'Refrigerante',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'coca', name: 'Coca-Cola', priceAdjustment: 0, default: true, available: true },
          { id: 'guarana', name: 'Guaraná', priceAdjustment: 0, available: true },
          { id: 'sprite', name: 'Sprite', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'queijo-extra', 'cheddar'],
    available: true,
    preparationTime: 18,
  },
  {
    id: 'combo-bacon',
    categoryId: 'combos',
    name: 'Combo Bacon',
    description: 'X-Bacon + Batata Cheddar + Refrigerante',
    fullDescription: 'Para os amantes de bacon! X-Bacon suculento com batata cheddar bacon e refrigerante lata.',
    price: 49.90,
    originalPrice: 59.70,
    tags: ['destaque', 'promocao'],
    modifierGroups: [
      {
        id: 'refri-combo-bacon',
        name: 'Refrigerante',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'coca', name: 'Coca-Cola', priceAdjustment: 0, default: true, available: true },
          { id: 'guarana', name: 'Guaraná', priceAdjustment: 0, available: true },
          { id: 'sprite', name: 'Sprite', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'hamburguer-extra', 'cheddar'],
    available: true,
    preparationTime: 20,
  },
  {
    id: 'combo-familia',
    categoryId: 'combos',
    name: 'Combo Família',
    description: '2 X-Bacon + Batata Grande + 2L Refrigerante',
    fullDescription: 'Perfeito para compartilhar! Dois X-Bacon, porção grande de batata frita e refrigerante 2 litros.',
    price: 79.90,
    originalPrice: 96.60,
    tags: ['destaque', 'promocao'],
    modifierGroups: [
      {
        id: 'refri-combo-familia',
        name: 'Refrigerante 2L',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'coca-2l', name: 'Coca-Cola', priceAdjustment: 0, default: true, available: true },
          { id: 'guarana-2l', name: 'Guaraná', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'cheddar', 'catupiry'],
    available: true,
    preparationTime: 25,
    servings: 'Serve 2-3 pessoas',
  },
  {
    id: 'combo-chopp',
    categoryId: 'combos',
    name: 'Combo Chopp',
    description: 'X-Tudo + Batata Média + Chopp 500ml',
    fullDescription: 'Para quem quer o melhor! X-Tudo completo com batata frita e chopp gelado 500ml.',
    price: 54.90,
    originalPrice: 64.70,
    tags: ['promocao'],
    modifierGroups: [
      {
        id: 'chopp-combo',
        name: 'Tipo de Chopp',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'pilsen', name: 'Pilsen', priceAdjustment: 0, default: true, available: true },
          { id: 'escuro', name: 'Escuro', priceAdjustment: 2, available: true },
        ],
      },
    ],
    availableAddOns: ['bacon', 'hamburguer-extra'],
    available: true,
    preparationTime: 22,
  },

  // ============ SOBREMESAS ============
  {
    id: 'petit-gateau',
    categoryId: 'sobremesas',
    name: 'Petit Gâteau',
    description: 'Bolinho de chocolate com sorvete de creme',
    fullDescription: 'Delicioso bolinho de chocolate com recheio cremoso, servido quente com uma bola de sorvete de creme e calda de chocolate.',
    price: 22.90,
    tags: ['mais-pedido'],
    modifierGroups: [
      {
        id: 'sorvete-petit',
        name: 'Sabor do Sorvete',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'creme', name: 'Creme', priceAdjustment: 0, default: true, available: true },
          { id: 'chocolate', name: 'Chocolate', priceAdjustment: 0, available: true },
          { id: 'morango', name: 'Morango', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 12,
  },
  {
    id: 'brownie',
    categoryId: 'sobremesas',
    name: 'Brownie com Sorvete',
    description: 'Brownie de chocolate com nozes e sorvete',
    fullDescription: 'Brownie caseiro de chocolate meio amargo com pedaços de nozes, servido morno com sorvete e chantilly.',
    price: 19.90,
    tags: [],
    modifierGroups: [
      {
        id: 'sorvete-brownie',
        name: 'Sabor do Sorvete',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'creme', name: 'Creme', priceAdjustment: 0, default: true, available: true },
          { id: 'chocolate', name: 'Chocolate', priceAdjustment: 0, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 8,
  },
  {
    id: 'milkshake',
    categoryId: 'sobremesas',
    name: 'Milkshake',
    description: 'Milkshake cremoso (400ml)',
    fullDescription: 'Milkshake cremoso feito com sorvete de qualidade. Sabores: Chocolate, Morango, Ovomaltine ou Nutella.',
    price: 18.90,
    tags: ['destaque'],
    modifierGroups: [
      {
        id: 'sabor-milkshake',
        name: 'Sabor',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: 'chocolate', name: 'Chocolate', priceAdjustment: 0, default: true, available: true },
          { id: 'morango', name: 'Morango', priceAdjustment: 0, available: true },
          { id: 'ovomaltine', name: 'Ovomaltine', priceAdjustment: 3, available: true },
          { id: 'nutella', name: 'Nutella', priceAdjustment: 5, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 8,
  },
  {
    id: 'acai',
    categoryId: 'sobremesas',
    name: 'Açaí na Tigela',
    description: 'Açaí cremoso com frutas e granola',
    fullDescription: 'Açaí cremoso de qualidade servido com banana, morango, granola e leite condensado. Opção de adicionar outros toppings.',
    price: 24.90,
    tags: ['novo'],
    modifierGroups: [
      {
        id: 'tamanho-acai',
        name: 'Tamanho',
        required: true,
        minSelect: 1,
        maxSelect: 1,
        options: [
          { id: '300ml', name: 'Pequeno (300ml)', priceAdjustment: -6, available: true },
          { id: '500ml', name: 'Médio (500ml)', priceAdjustment: 0, default: true, available: true },
          { id: '700ml', name: 'Grande (700ml)', priceAdjustment: 8, available: true },
        ],
      },
    ],
    availableAddOns: [],
    available: true,
    preparationTime: 5,
  },
];

// Exportação do cardápio completo
export const menu: Menu = {
  categories,
  products,
  addOns,
  tags,
  lastUpdated: new Date().toISOString(),
};

// Helpers para buscar dados
export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.categoryId === categoryId && p.available);
}

export function getProductById(productId: string): Product | undefined {
  return products.find(p => p.id === productId);
}

export function getCategoryById(categoryId: string): Category | undefined {
  return categories.find(c => c.id === categoryId);
}

export function getAddOnById(addOnId: string): AddOn | undefined {
  return addOns.find(a => a.id === addOnId);
}

export function getTagById(tagId: string): Tag | undefined {
  return tags.find(t => t.id === tagId);
}

export function searchProducts(query: string): Product[] {
  const normalizedQuery = query.toLowerCase().trim();
  return products.filter(p =>
    p.available && (
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.tags.some(t => t.toLowerCase().includes(normalizedQuery))
    )
  );
}

export function getProductsByTag(tagId: string): Product[] {
  return products.filter(p => p.available && p.tags.includes(tagId as any));
}
