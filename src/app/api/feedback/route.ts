import { NextRequest, NextResponse } from 'next/server';
import { writeFile, readFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

/**
 * API de Feedback
 *
 * Salva avaliações dos clientes em um arquivo JSON local.
 * Em produção, conectar a um banco de dados real.
 *
 * POST /api/feedback
 * Body: { name: string, rating: number, message: string, wouldRecommend?: boolean }
 */

const DATA_DIR = path.join(process.cwd(), 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');

interface Feedback {
  id: string;
  name: string;
  rating: number;
  message: string;
  wouldRecommend: boolean;
  createdAt: string;
}

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

async function getFeedbacks(): Promise<Feedback[]> {
  try {
    await ensureDataDir();
    if (!existsSync(FEEDBACK_FILE)) {
      return [];
    }
    const data = await readFile(FEEDBACK_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveFeedbacks(feedbacks: Feedback[]) {
  await ensureDataDir();
  await writeFile(FEEDBACK_FILE, JSON.stringify(feedbacks, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, rating, message, wouldRecommend = true } = body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }

    if (!rating || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: 'Nota deve ser entre 1 e 5' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Mensagem é obrigatória' },
        { status: 400 }
      );
    }

    const feedback: Feedback = {
      id: `fb-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      rating,
      message: message.trim(),
      wouldRecommend: Boolean(wouldRecommend),
      createdAt: new Date().toISOString(),
    };

    const feedbacks = await getFeedbacks();
    feedbacks.push(feedback);
    await saveFeedbacks(feedbacks);

    return NextResponse.json({
      success: true,
      message: 'Feedback recebido com sucesso!',
      data: { id: feedback.id },
    });
  } catch (error) {
    console.error('Error saving feedback:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const feedbacks = await getFeedbacks();
    return NextResponse.json({
      success: true,
      data: feedbacks,
    });
  } catch (error) {
    console.error('Error getting feedbacks:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
