/**
 * Tipos do sistema de cardápio
 * Estrutura preparada para evolução para sistema de pedidos online
 */

// Tags/badges para produtos
export type ProductTag =
  | 'mais-pedido'
  | 'novo'
  | 'vegetariano'
  | 'vegano'
  | 'sem-gluten'
  | 'apimentado'
  | 'promocao'
  | 'destaque'
  | 'sem-lactose';

export interface Tag {
  id: ProductTag;
  label: string;
  color: string;
  icon?: string;
}

// Categoria do cardápio
export interface Category {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  order: number;
  active: boolean;
}

// Grupo de modificadores (ex: tamanho, tipo de pão, borda)
export interface ModifierGroup {
  id: string;
  name: string;
  description?: string;
  required: boolean; // Se é obrigatório selecionar
  minSelect: number; // Mínimo de opções
  maxSelect: number; // Máximo de opções (1 = radio, >1 = checkbox)
  options: ModifierOption[];
}

// Opção dentro de um grupo de modificadores
export interface ModifierOption {
  id: string;
  name: string;
  description?: string;
  priceAdjustment: number; // Valor a adicionar/subtrair do preço base
  default?: boolean; // Se é a opção padrão
  available: boolean;
}

// Adicional (ex: bacon extra, queijo, ovo)
export interface AddOn {
  id: string;
  name: string;
  description?: string;
  price: number;
  category?: string; // Para agrupar adicionais (ex: "proteínas", "queijos")
  maxQuantity: number; // Quantidade máxima permitida
  available: boolean;
}

// Produto do cardápio
export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  fullDescription?: string; // Descrição completa para modal
  price: number;
  originalPrice?: number; // Para mostrar desconto
  image?: string;
  tags: ProductTag[];
  modifierGroups: ModifierGroup[];
  availableAddOns: string[]; // IDs dos adicionais disponíveis
  available: boolean;
  preparationTime?: number; // Tempo em minutos
  servings?: string; // Ex: "Serve 2 pessoas"
  ingredients?: string[]; // Lista de ingredientes
  allergens?: string[]; // Alérgenos
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
}

// Cardápio completo
export interface Menu {
  categories: Category[];
  products: Product[];
  addOns: AddOn[];
  tags: Tag[];
  lastUpdated: string;
}

// Item selecionado (para montar pedido)
export interface SelectedProduct {
  product: Product;
  quantity: number;
  selectedModifiers: {
    groupId: string;
    optionIds: string[];
  }[];
  selectedAddOns: {
    addOnId: string;
    quantity: number;
  }[];
  observation?: string;
  unitPrice: number; // Preço calculado com modificadores e adicionais
  totalPrice: number; // unitPrice * quantity
}

// Helpers para cálculo de preço
export function calculateItemPrice(
  product: Product,
  selectedModifiers: SelectedProduct['selectedModifiers'],
  selectedAddOns: SelectedProduct['selectedAddOns'],
  addOnsMap: Map<string, AddOn>,
  modifierGroupsMap: Map<string, ModifierGroup>
): number {
  let price = product.price;

  // Adicionar ajustes de modificadores
  for (const modifier of selectedModifiers) {
    const group = modifierGroupsMap.get(modifier.groupId);
    if (group) {
      for (const optionId of modifier.optionIds) {
        const option = group.options.find(o => o.id === optionId);
        if (option) {
          price += option.priceAdjustment;
        }
      }
    }
  }

  // Adicionar preço dos adicionais
  for (const addOn of selectedAddOns) {
    const addOnData = addOnsMap.get(addOn.addOnId);
    if (addOnData) {
      price += addOnData.price * addOn.quantity;
    }
  }

  return price;
}
