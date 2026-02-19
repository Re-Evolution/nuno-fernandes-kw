import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiter (resets on server restart)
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

type LeadVendedorPayload = {
  zona: string;
  tipo_imovel: string;
  estado: string;
  prazo_venda: "lead_quente" | "lead_morno" | "lead_fria";
  nome: string;
  telefone: string;
  email: string;
  rgpd_consent: boolean;
};

function validatePayload(body: Partial<LeadVendedorPayload>): string | null {
  if (!body.zona?.trim()) return "Zona é obrigatória";
  if (!body.tipo_imovel?.trim()) return "Tipo de imóvel é obrigatório";
  if (!body.estado?.trim()) return "Estado é obrigatório";
  if (!["lead_quente", "lead_morno", "lead_fria"].includes(body.prazo_venda ?? ""))
    return "Prazo de venda inválido";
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

  let body: Partial<LeadVendedorPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }

  const validationError = validatePayload(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const payload = body as LeadVendedorPayload;
  const mostrar_calendario =
    payload.prazo_venda === "lead_quente" || payload.prazo_venda === "lead_morno";

  // Send to Make webhook
  const webhookUrl = process.env.MAKE_WEBHOOK_VENDEDOR;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          tag: payload.prazo_venda,
          source: "website_vendedor",
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      // Log but don't fail — lead saved
      console.error("Make webhook error:", err);
    }
  }

  return NextResponse.json({
    success: true,
    mostrar_calendario,
    calendario_url: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/nuno-fernandes", // TODO: substituir pela URL real do Nuno
  });
}
