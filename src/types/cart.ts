/**
 * Tipos do sistema de carrinho (preparado para futuro)
 * Base para evolução para sistema de pedidos online
 */

import { SelectedProduct } from './menu';

// Status do carrinho
export type CartStatus = 'active' | 'abandoned' | 'converted';

// Carrinho de compras
export interface Cart {
  id: string;
  customerId?: string; // Opcional até ter sistema de login
  items: CartItem[];
  status: CartStatus;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}

// Item no carrinho
export interface CartItem extends SelectedProduct {
  cartItemId: string; // ID único do item no carrinho
  addedAt: string;
}

// Resumo do carrinho
export interface CartSummary {
  itemCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

// Ações do carrinho
export type CartAction =
  | { type: 'ADD_ITEM'; payload: SelectedProduct }
  | { type: 'REMOVE_ITEM'; payload: { cartItemId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { cartItemId: string; quantity: number } }
  | { type: 'UPDATE_OBSERVATION'; payload: { cartItemId: string; observation: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_COUPON'; payload: { code: string } }
  | { type: 'REMOVE_COUPON' };

// Estado do carrinho para Context/Store
export interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;
}

// Cupom de desconto (futuro)
export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'freeDelivery';
  value: number;
  minOrderValue?: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit?: number;
  usageCount: number;
  active: boolean;
}
