/**
 * Configurações do Programa de Fidelidade - Seu Batista
 *
 * REGRAS DO PROGRAMA:
 * - A cada R$10 gastos, o cliente acumula 1 ponto
 * - A cada 10 pontos, ganha um lanche básico grátis
 * - A cada 25 pontos, ganha uma pizza brotinho grátis
 * - A cada 50 pontos, ganha um chopp grátis + porção
 *
 * COMO FUNCIONA (fluxo atual via WhatsApp):
 * 1. Cliente faz pedido pelo site (gera orderId único)
 * 2. Atendente confirma o pedido e registra no sistema
 * 3. Pontos são creditados automaticamente após confirmação
 * 4. Cliente pode consultar pontos e resgatar prêmios
 */

export const loyaltyConfig = {
  // Nome do programa
  programName: "Clube Seu Batista",

  // Regra de acúmulo de pontos
  rules: {
    // Quantos reais equivalem a 1 ponto
    reaisPerPoint: 10,

    // Arredondamento: 'floor' (para baixo), 'ceil' (para cima), 'round' (mais próximo)
    rounding: 'floor' as const,

    // Valor mínimo do pedido para ganhar pontos
    minimumOrderValue: 15,

    // Multiplicadores especiais (ex: aniversário, promoções)
    multipliers: {
      birthday: 2,        // Dobro de pontos no aniversário
      firstOrder: 1.5,    // 50% extra no primeiro pedido
      weekendBonus: 1,    // Sem bônus no fim de semana (pode ativar depois)
    },

    // Validade dos pontos em dias (0 = sem validade)
    pointsExpirationDays: 365,
  },

  // Prêmios disponíveis para resgate
  rewards: [
    {
      id: 'reward-1',
      name: 'Lanche Básico',
      description: 'Um X-Burguer clássico por conta da casa!',
      pointsCost: 10,
      category: 'lanche',
      active: true,
    },
    {
      id: 'reward-2',
      name: 'Pizza Brotinho',
      description: 'Uma pizza brotinho de qualquer sabor!',
      pointsCost: 25,
      category: 'pizza',
      active: true,
    },
    {
      id: 'reward-3',
      name: 'Combo Chopp',
      description: 'Chopp 300ml + Porção de batata frita!',
      pointsCost: 50,
      category: 'bebida',
      active: true,
    },
    {
      id: 'reward-4',
      name: 'Super Combo',
      description: 'Lanche especial + Batata + Refrigerante!',
      pointsCost: 40,
      category: 'combo',
      active: true,
    },
  ],

  // Níveis de fidelidade (gamificação futura)
  tiers: [
    {
      name: 'Bronze',
      minPoints: 0,
      icon: '🥉',
      benefits: ['Acumula pontos normalmente'],
    },
    {
      name: 'Prata',
      minPoints: 100,
      icon: '🥈',
      benefits: ['10% extra em pontos', 'Prioridade na fila'],
    },
    {
      name: 'Ouro',
      minPoints: 300,
      icon: '🥇',
      benefits: ['20% extra em pontos', 'Lanche de aniversário grátis', 'Acesso a promoções exclusivas'],
    },
    {
      name: 'Diamante',
      minPoints: 500,
      icon: '💎',
      benefits: ['30% extra em pontos', 'Combo de aniversário grátis', 'Reserva de mesa VIP'],
    },
  ],

  // Mensagens do programa
  messages: {
    welcome: "Bem-vindo ao Clube Seu Batista! A cada R$10 em pedidos, você ganha 1 ponto para trocar por prêmios deliciosos!",
    pointsEarned: (points: number) => `Você ganhou ${points} ponto${points > 1 ? 's' : ''}! Continue pedindo e acumule mais.`,
    rewardRedeemed: (reward: string) => `Parabéns! Você resgatou: ${reward}. Aproveite!`,
    tierUp: (tier: string) => `Uau! Você subiu para o nível ${tier}! Novos benefícios desbloqueados.`,
  },
} as const;

export type LoyaltyConfig = typeof loyaltyConfig;
export type LoyaltyReward = typeof loyaltyConfig.rewards[number];
export type LoyaltyTier = typeof loyaltyConfig.tiers[number];
