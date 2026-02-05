/**
 * Serviço de Carrinho - Seu Batista
 *
 * Base para sistema de pedidos online (futuro).
 * Atualmente o pedido é feito via WhatsApp, mas esta estrutura
 * permite evolução para checkout completo.
 *
 * PARA ATIVAR CARRINHO NO FUTURO:
 * 1. Implementar CartContext usando este serviço
 * 2. Adicionar botão "Adicionar ao Carrinho" no ProductModal
 * 3. Criar página /carrinho com resumo e checkout
 * 4. Integrar com gateway de pagamento
 */

import { Cart, CartItem, CartSummary, CartAction } from '@/types/cart';
import { SelectedProduct } from '@/types/menu';

/**
 * Gera um ID único para o carrinho
 */
export function generateCartId(): string {
  return `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Gera um ID único para item no carrinho
 */
export function generateCartItemId(): string {
  return `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Cria um novo carrinho vazio
 */
export function createCart(customerId?: string): Cart {
  return {
    id: generateCartId(),
    customerId,
    items: [],
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Adiciona um item ao carrinho
 */
export function addItemToCart(cart: Cart, product: SelectedProduct): Cart {
  const cartItem: CartItem = {
    ...product,
    cartItemId: generateCartItemId(),
    addedAt: new Date().toISOString(),
  };

  return {
    ...cart,
    items: [...cart.items, cartItem],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Remove um item do carrinho
 */
export function removeItemFromCart(cart: Cart, cartItemId: string): Cart {
  return {
    ...cart,
    items: cart.items.filter(item => item.cartItemId !== cartItemId),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Atualiza a quantidade de um item
 */
export function updateItemQuantity(cart: Cart, cartItemId: string, quantity: number): Cart {
  if (quantity <= 0) {
    return removeItemFromCart(cart, cartItemId);
  }

  return {
    ...cart,
    items: cart.items.map(item =>
      item.cartItemId === cartItemId
        ? {
            ...item,
            quantity,
            totalPrice: item.unitPrice * quantity,
          }
        : item
    ),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Atualiza a observação de um item
 */
export function updateItemObservation(cart: Cart, cartItemId: string, observation: string): Cart {
  return {
    ...cart,
    items: cart.items.map(item =>
      item.cartItemId === cartItemId
        ? { ...item, observation }
        : item
    ),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Limpa o carrinho
 */
export function clearCart(cart: Cart): Cart {
  return {
    ...cart,
    items: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Calcula o resumo do carrinho
 */
export function calculateCartSummary(cart: Cart, deliveryFee: number = 0, discount: number = 0): CartSummary {
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.items.reduce((sum, item) => sum + item.totalPrice, 0);
  const total = Math.max(0, subtotal - discount + deliveryFee);

  return {
    itemCount,
    subtotal,
    discount,
    deliveryFee,
    total,
  };
}

/**
 * Reducer do carrinho para uso com useReducer ou Context
 */
export function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'ADD_ITEM':
      return addItemToCart(state, action.payload);

    case 'REMOVE_ITEM':
      return removeItemFromCart(state, action.payload.cartItemId);

    case 'UPDATE_QUANTITY':
      return updateItemQuantity(state, action.payload.cartItemId, action.payload.quantity);

    case 'UPDATE_OBSERVATION':
      return updateItemObservation(state, action.payload.cartItemId, action.payload.observation);

    case 'CLEAR_CART':
      return clearCart(state);

    default:
      return state;
  }
}

/**
 * Valida se o carrinho está pronto para checkout
 */
export function validateCartForCheckout(cart: Cart): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (cart.items.length === 0) {
    errors.push('O carrinho está vazio');
  }

  // Verificar se todos os itens ainda estão disponíveis
  // (implementar verificação com banco de dados em produção)

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Converte carrinho para formato de pedido
 */
export function cartToOrderItems(cart: Cart) {
  return cart.items.map(item => ({
    productId: item.product.id,
    productName: item.product.name,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    totalPrice: item.totalPrice,
    modifiers: item.selectedModifiers.flatMap(m =>
      m.optionIds.map(optId => {
        const group = item.product.modifierGroups.find(g => g.id === m.groupId);
        const option = group?.options.find(o => o.id === optId);
        return option?.name || optId;
      })
    ),
    addOns: item.selectedAddOns.map(a => `${a.addOnId} x${a.quantity}`),
    observation: item.observation,
  }));
}
