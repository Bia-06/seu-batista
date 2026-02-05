/**
 * Utilitários para geração de pedidos
 * Preparado para integração futura com sistema de pedidos online
 */

import { siteConfig } from '@/config/site.config';

/**
 * Gera um ID único para o pedido
 * Formato: SB-YYYYMMDD-XXXX (ex: SB-20240215-A1B2)
 */
export function generateOrderId(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SB-${dateStr}-${randomPart}`;
}

interface OrderMessageParams {
  orderId: string;
  productName: string;
  quantity: number;
  modifiers: string[];
  addOns: string[];
  observation: string;
  totalPrice: number;
}

/**
 * Constrói a mensagem para enviar via WhatsApp
 */
export function buildWhatsAppMessage(params: OrderMessageParams): string {
  const {
    orderId,
    productName,
    quantity,
    modifiers,
    addOns,
    observation,
    totalPrice,
  } = params;

  let message = `🍔 *Novo Pedido - ${siteConfig.shortName}*\n\n`;
  message += `📋 *Pedido:* ${orderId}\n\n`;
  message += `*Item:* ${productName}\n`;
  message += `*Quantidade:* ${quantity}\n`;

  if (modifiers.length > 0) {
    message += `\n*Opções:*\n`;
    modifiers.forEach((mod) => {
      message += `  • ${mod}\n`;
    });
  }

  if (addOns.length > 0) {
    message += `\n*Adicionais:*\n`;
    addOns.forEach((addon) => {
      message += `  • ${addon}\n`;
    });
  }

  if (observation) {
    message += `\n*Observação:* ${observation}\n`;
  }

  message += `\n💰 *Total:* R$ ${totalPrice.toFixed(2).replace('.', ',')}\n`;
  message += `\n---\n`;
  message += `_Pedido feito pelo site_`;

  return message;
}

/**
 * Formata o resumo do pedido como JSON (para uso futuro com sistema de pedidos)
 */
export interface OrderSummary {
  orderId: string;
  product: {
    id: string;
    name: string;
    basePrice: number;
  };
  quantity: number;
  modifiers: Array<{
    groupId: string;
    groupName: string;
    optionId: string;
    optionName: string;
    priceAdjustment: number;
  }>;
  addOns: Array<{
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
  observation: string;
  subtotal: number;
  total: number;
  createdAt: string;
  status: 'pending';
}

export function buildOrderSummary(
  orderId: string,
  productId: string,
  productName: string,
  basePrice: number,
  quantity: number,
  modifiers: OrderSummary['modifiers'],
  addOns: OrderSummary['addOns'],
  observation: string,
  total: number
): OrderSummary {
  return {
    orderId,
    product: {
      id: productId,
      name: productName,
      basePrice,
    },
    quantity,
    modifiers,
    addOns,
    observation,
    subtotal: total / quantity,
    total,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
}
