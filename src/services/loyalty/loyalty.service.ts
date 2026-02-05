/**
 * Serviço de Fidelidade - Seu Batista
 *
 * Funções puras para cálculo de pontos e gerenciamento do programa de fidelidade.
 * Preparado para integração futura com backend/painel admin.
 *
 * COMO USAR NO FUTURO:
 * 1. Quando o atendente confirmar um pedido via WhatsApp, chamar registerOrderPoints()
 * 2. O cliente pode consultar seus pontos e resgatar prêmios
 * 3. Integrar com banco de dados para persistência
 */

import { loyaltyConfig } from '@/config/loyalty.config';
import { Order, LoyaltyLedger, LedgerType, Customer, LoyaltyRule } from '@/types/loyalty';

/**
 * Calcula quantos pontos um pedido deve render
 */
export function calculatePoints(total: number, rule?: Partial<LoyaltyRule>): number {
  const {
    reaisPerPoint = loyaltyConfig.rules.reaisPerPoint,
    rounding = loyaltyConfig.rules.rounding,
    minimumOrderValue = loyaltyConfig.rules.minimumOrderValue,
    multiplier = 1,
  } = rule || {};

  // Não ganha pontos se o pedido for menor que o mínimo
  if (total < minimumOrderValue) {
    return 0;
  }

  const rawPoints = (total / reaisPerPoint) * multiplier;

  // Aplica arredondamento
  switch (rounding) {
    case 'ceil':
      return Math.ceil(rawPoints);
    case 'round':
      return Math.round(rawPoints);
    case 'floor':
    default:
      return Math.floor(rawPoints);
  }
}

/**
 * Constrói uma entrada no livro de pontos
 */
export function buildLedgerEntry(
  order: Order,
  points: number,
  type: LedgerType,
  currentBalance: number,
  description?: string
): Omit<LoyaltyLedger, 'id'> {
  const isDebit = type === 'REDEEM' || type === 'EXPIRE';
  const adjustedPoints = isDebit ? -Math.abs(points) : Math.abs(points);
  const newBalance = currentBalance + adjustedPoints;

  const defaultDescriptions: Record<LedgerType, string> = {
    EARN: `Pontos do pedido ${order.orderId}`,
    REDEEM: `Resgate de prêmio`,
    EXPIRE: `Pontos expirados`,
    ADJUST: `Ajuste manual`,
    BONUS: `Bônus especial`,
  };

  return {
    customerId: order.customerId || '',
    orderId: order.id,
    points: adjustedPoints,
    type,
    description: description || defaultDescriptions[type],
    balance: Math.max(0, newBalance),
    createdAt: new Date().toISOString(),
    expiresAt: type === 'EARN' && loyaltyConfig.rules.pointsExpirationDays > 0
      ? new Date(Date.now() + loyaltyConfig.rules.pointsExpirationDays * 24 * 60 * 60 * 1000).toISOString()
      : undefined,
  };
}

/**
 * Determina o tier (nível) do cliente baseado nos pontos acumulados
 */
export function getCustomerTier(lifetimePoints: number): string {
  const tiers = [...loyaltyConfig.tiers].sort((a, b) => b.minPoints - a.minPoints);

  for (const tier of tiers) {
    if (lifetimePoints >= tier.minPoints) {
      return tier.name;
    }
  }

  return loyaltyConfig.tiers[0]?.name || 'Bronze';
}

/**
 * Verifica se o cliente pode resgatar um prêmio
 */
export function canRedeemReward(customer: Customer, pointsCost: number): boolean {
  return customer.availablePoints >= pointsCost;
}

/**
 * Calcula o multiplicador de pontos baseado no tier do cliente
 */
export function getTierMultiplier(tierName: string): number {
  const tier = loyaltyConfig.tiers.find(t => t.name === tierName);
  if (!tier) return 1;

  // Extrai o multiplicador dos benefícios (ex: "10% extra em pontos" -> 1.1)
  const bonusBenefit = tier.benefits.find(b => b.includes('extra em pontos'));
  if (bonusBenefit) {
    const match = bonusBenefit.match(/(\d+)%/);
    if (match) {
      return 1 + parseInt(match[1]) / 100;
    }
  }

  return 1;
}

/**
 * Gera o resumo de pontos para exibição
 */
export function getPointsSummary(customer: Customer): {
  available: number;
  pending: number;
  lifetime: number;
  tier: string;
  tierIcon: string;
  nextTier: { name: string; pointsNeeded: number } | null;
} {
  const currentTier = loyaltyConfig.tiers.find(t => t.name === customer.currentTier);
  const tiers = [...loyaltyConfig.tiers].sort((a, b) => a.minPoints - b.minPoints);
  const currentIndex = tiers.findIndex(t => t.name === customer.currentTier);
  const nextTier = currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null;

  return {
    available: customer.availablePoints,
    pending: 0, // Implementar quando tiver sistema de pedidos pendentes
    lifetime: customer.lifetimePoints,
    tier: customer.currentTier,
    tierIcon: currentTier?.icon || '🥉',
    nextTier: nextTier
      ? {
          name: nextTier.name,
          pointsNeeded: nextTier.minPoints - customer.lifetimePoints,
        }
      : null,
  };
}

/**
 * Registra pontos de um pedido (chamado quando o atendente confirma o pedido)
 *
 * FLUXO FUTURO:
 * 1. Cliente faz pedido via WhatsApp (gera orderId)
 * 2. Atendente recebe e prepara o pedido
 * 3. Atendente confirma conclusão no painel admin
 * 4. Sistema chama registerOrderPoints() automaticamente
 * 5. Cliente recebe notificação dos pontos ganhos
 */
export function registerOrderPoints(
  order: Order,
  customer: Customer
): {
  pointsEarned: number;
  newBalance: number;
  newLifetimePoints: number;
  tierChanged: boolean;
  newTier: string;
  ledgerEntry: Omit<LoyaltyLedger, 'id'>;
} {
  // Calcula o multiplicador do tier atual
  const tierMultiplier = getTierMultiplier(customer.currentTier);

  // Calcula pontos base
  const basePoints = calculatePoints(order.total);

  // Aplica multiplicador do tier
  const pointsEarned = Math.floor(basePoints * tierMultiplier);

  // Atualiza saldos
  const newBalance = customer.availablePoints + pointsEarned;
  const newLifetimePoints = customer.lifetimePoints + pointsEarned;

  // Verifica se subiu de tier
  const newTier = getCustomerTier(newLifetimePoints);
  const tierChanged = newTier !== customer.currentTier;

  // Cria entrada no ledger
  const ledgerEntry = buildLedgerEntry(
    order,
    pointsEarned,
    'EARN',
    customer.availablePoints,
    tierMultiplier > 1
      ? `Pontos do pedido ${order.orderId} (+${Math.round((tierMultiplier - 1) * 100)}% bônus ${customer.currentTier})`
      : undefined
  );

  return {
    pointsEarned,
    newBalance,
    newLifetimePoints,
    tierChanged,
    newTier,
    ledgerEntry,
  };
}

/**
 * Processa resgate de prêmio
 */
export function redeemReward(
  customer: Customer,
  rewardId: string
): {
  success: boolean;
  error?: string;
  newBalance?: number;
  redemptionCode?: string;
} {
  const reward = loyaltyConfig.rewards.find(r => r.id === rewardId);

  if (!reward) {
    return { success: false, error: 'Prêmio não encontrado' };
  }

  if (!reward.active) {
    return { success: false, error: 'Este prêmio não está mais disponível' };
  }

  if (!canRedeemReward(customer, reward.pointsCost)) {
    return {
      success: false,
      error: `Você precisa de ${reward.pointsCost} pontos. Você tem ${customer.availablePoints}.`,
    };
  }

  // Gera código de resgate
  const redemptionCode = `SB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

  return {
    success: true,
    newBalance: customer.availablePoints - reward.pointsCost,
    redemptionCode,
  };
}
