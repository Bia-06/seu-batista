/**
 * Exportação central de todos os tipos
 */

export * from './menu';
export * from './cart';
export * from './loyalty';

// Tipos de formulários
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface FeedbackFormData {
  name: string;
  rating: number; // 1-5
  message: string;
  wouldRecommend?: boolean;
}

export interface JobApplicationFormData {
  name: string;
  email: string;
  phone: string;
  position: string;
  message: string;
  resumeUrl?: string; // URL do currículo (quando implementar upload)
}

// Resposta padrão das APIs
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
