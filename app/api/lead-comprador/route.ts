import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  return false;
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

type LeadCompradorPayload = {
  tipo_imovel: string;
  zona: string;
  orcamento: string;
  finalidade: string;
  nome: string;
  telefone: string;
  email: string;
  rgpd_consent: boolean;
};

function validatePayload(body: Partial<LeadCompradorPayload>): string | null {
  if (!body.tipo_imovel?.trim()) return "Tipo de imóvel é obrigatório";
  if (!body.zona?.trim()) return "Zona é obrigatória";
  if (!body.orcamento?.trim()) return "Orçamento é obrigatório";
  if (!body.finalidade?.trim()) return "Finalidade é obrigatória";
  if (!body.nome?.trim()) return "Nome é obrigatório";
  if (!body.telefone?.trim()) return "Telefone é obrigatório";
  if ((body.telefone ?? "").replace(/[^\d]/g, "").length < 9)
    return "Telefone inválido";
  if (!body.email?.trim()) return "Email é obrigatório";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email ?? ""))
    return "Email inválido";
  if (!body.rgpd_consent) return "Consentimento RGPD é obrigatório";
  return null;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Demasiadas submissões. Tente novamente mais tarde." },
      { status: 429 }
    );
  }

  let body: Partial<LeadCompradorPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }

  const validationError = validatePayload(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  // Send to Make webhook
  const webhookUrl = process.env.MAKE_WEBHOOK_COMPRADOR;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          source: "website_comprador",
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      console.error("Make webhook error:", err);
    }
  }

  return NextResponse.json({ success: true });
}
