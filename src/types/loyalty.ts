/**
 * Tipos do sistema de fidelidade (pontos)
 * Base para programa de pontos por pedido
 */

// Cliente
export interface Customer {
  id: string;
  name: string;
  phone: string; // Identificador principal (formato: apenas números)
  email?: string;
  birthDate?: string;
  createdAt: string;
  updatedAt: string;
  // Dados de fidelidade
  totalPoints: number;
  availablePoints: number;
  lifetimePoints: number; // Total já acumulado (inclui resgatados)
  currentTier: string;
  // Metadados
  totalOrders: number;
  totalSpent: number;
  lastOrderAt?: string;
}

// Status do pedido
export type OrderStatus =
  | 'pending'      // Aguardando confirmação
  | 'confirmed'    // Confirmado pelo atendente
  | 'preparing'    // Em preparo
  | 'ready'        // Pronto para retirada/entrega
  | 'delivered'    // Entregue
  | 'cancelled';   // Cancelado

// Pedido
export interface Order {
  id: string;
  orderId: string; // ID amigável (ex: "SB-20240215-001")
  customerId?: string;
  customerPhone: string; // Para identificar mesmo sem cadastro
  customerName?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod?: string;
  observation?: string;
  // Timestamps
  createdAt: string;
  confirmedAt?: string;
  completedAt?: string;
  // Fidelidade
  pointsEarned?: number;
  pointsRedeemed?: number;
  rewardRedeemed?: string;
}

// Item do pedido
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  modifiers: string[]; // Descrição dos modificadores selecionados
  addOns: string[]; // Descrição dos adicionais
  observation?: string;
}

// Tipo de transação de pontos
export type LedgerType = 'EARN' | 'REDEEM' | 'EXPIRE' | 'ADJUST' | 'BONUS';

// Registro no livro de pontos
export interface LoyaltyLedger {
  id: string;
  customerId: string;
  orderId?: string; // Opcional (ajustes manuais não têm pedido)
  points: number; // Positivo para ganho, negativo para resgate
  type: LedgerType;
  description: string;
  balance: number; // Saldo após transação
  createdAt: string;
  expiresAt?: string; // Para pontos que expiram
  createdBy?: string; // ID do usuário admin que fez ajuste manual
}

// Regra de pontos (configurável)
export interface LoyaltyRule {
  reaisPerPoint: number;
  rounding: 'floor' | 'ceil' | 'round';
  minimumOrderValue: number;
  multiplier: number; // Para promoções
}

// Resgate de prêmio
export interface RewardRedemption {
  id: string;
  customerId: string;
  rewardId: string;
  rewardName: string;
  pointsCost: number;
  status: 'pending' | 'used' | 'expired' | 'cancelled';
  code: string; // Código para apresentar no estabelecimento
  createdAt: string;
  usedAt?: string;
  expiresAt: string;
}

// Funções utilitárias de fidelidade (implementadas em services/loyalty)
export interface LoyaltyService {
  calculatePoints: (total: number, rule: LoyaltyRule) => number;
  buildLedgerEntry: (order: Order, points: number, type: LedgerType) => Omit<LoyaltyLedger, 'id'>;
  getCustomerTier: (lifetimePoints: number) => string;
  canRedeemReward: (customer: Customer, pointsCost: number) => boolean;
}
