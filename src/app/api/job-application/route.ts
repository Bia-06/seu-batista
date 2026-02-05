import { NextRequest, NextResponse } from 'next/server';
import { writeFile, readFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

/**
 * API de Candidaturas (Trabalhe Conosco)
 *
 * Salva candidaturas em um arquivo JSON local.
 * Em produção, conectar a um banco de dados real e/ou enviar email.
 *
 * POST /api/job-application
 * Body: { name: string, email?: string, phone: string, position: string, message?: string }
 */

const DATA_DIR = path.join(process.cwd(), 'data');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'job-applications.json');

interface JobApplication {
  id: string;
  name: string;
  email?: string;
  phone: string;
  position: string;
  message?: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'rejected';
  createdAt: string;
}

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

async function getApplications(): Promise<JobApplication[]> {
  try {
    await ensureDataDir();
    if (!existsSync(APPLICATIONS_FILE)) {
      return [];
    }
    const data = await readFile(APPLICATIONS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveApplications(applications: JobApplication[]) {
  await ensureDataDir();
  await writeFile(APPLICATIONS_FILE, JSON.stringify(applications, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, position, message } = body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Telefone é obrigatório' },
        { status: 400 }
      );
    }

    if (!position || typeof position !== 'string' || position.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Cargo de interesse é obrigatório' },
        { status: 400 }
      );
    }

    const application: JobApplication = {
      id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email?.trim() || undefined,
      phone: phone.trim(),
      position: position.trim(),
      message: message?.trim() || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const applications = await getApplications();
    applications.push(application);
    await saveApplications(applications);

    return NextResponse.json({
      success: true,
      message: 'Candidatura recebida com sucesso!',
      data: { id: application.id },
    });
  } catch (error) {
    console.error('Error saving job application:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const applications = await getApplications();
    return NextResponse.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    console.error('Error getting job applications:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
