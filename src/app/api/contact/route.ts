import { NextRequest, NextResponse } from 'next/server';
import { writeFile, readFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

/**
 * API de Contato
 *
 * Salva mensagens de contato em um arquivo JSON local.
 * Em produção, conectar a um banco de dados e/ou enviar email.
 *
 * POST /api/contact
 * Body: { name: string, email: string, phone?: string, message: string }
 */

const DATA_DIR = path.join(process.cwd(), 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

async function getContacts(): Promise<ContactMessage[]> {
  try {
    await ensureDataDir();
    if (!existsSync(CONTACTS_FILE)) {
      return [];
    }
    const data = await readFile(CONTACTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveContacts(contacts: ContactMessage[]) {
  await ensureDataDir();
  await writeFile(CONTACTS_FILE, JSON.stringify(contacts, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'E-mail válido é obrigatório' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Mensagem é obrigatória' },
        { status: 400 }
      );
    }

    const contact: ContactMessage = {
      id: `contact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || undefined,
      message: message.trim(),
      status: 'unread',
      createdAt: new Date().toISOString(),
    };

    const contacts = await getContacts();
    contacts.push(contact);
    await saveContacts(contacts);

    return NextResponse.json({
      success: true,
      message: 'Mensagem recebida com sucesso!',
      data: { id: contact.id },
    });
  } catch (error) {
    console.error('Error saving contact:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const contacts = await getContacts();
    return NextResponse.json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    console.error('Error getting contacts:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
