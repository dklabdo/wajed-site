import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { getCategory } from '@/lib/categories';
import { MAX_NICHES, WILAYAS, normalizePhone, type DeliveryPayload, type StorePayload } from '@/lib/partners';

export const runtime = 'nodejs';

type Body = { leadId?: string; type?: 'store' | 'delivery'; data?: Partial<StorePayload & DeliveryPayload> };

const str = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function validateStore(d: Partial<StorePayload>): string | null {
  const stage = d.stage ?? 1;
  const cat = getCategory(str(d.categorySlug));
  if (!cat) return 'Catégorie inconnue.';
  if (!str(d.businessName)) return 'Nom du commerce requis.';
  if (!str(d.ownerName)) return 'Nom du contact requis.';
  if (!normalizePhone(str(d.phone))) return 'Numéro WhatsApp invalide.';
  if (!WILAYAS.includes(str(d.wilaya))) return 'Wilaya requise.';
  if (stage < 4) return null; // partial lead: step 1 is enough
  const niches = Array.isArray(d.niches) ? d.niches : [];
  if (niches.length < 1 || niches.length > MAX_NICHES) return 'Choisissez 1 à 3 spécialités.';
  if (!d.hours) return 'Horaires requis.';
  if (!str(d.delivery)) return 'Mode de livraison requis.';
  if (!str(d.prep)) return 'Délai de préparation requis.';
  if (!d.consentTerms) return 'Vous devez accepter les conditions.';
  return null;
}

function validateDelivery(d: Partial<DeliveryPayload>): string | null {
  if (!str(d.fullName)) return 'Nom requis.';
  if (!normalizePhone(str(d.phone))) return 'Numéro invalide.';
  if (!WILAYAS.includes(str(d.wilaya))) return 'Wilaya requise.';
  if (!str(d.vehicle)) return 'Véhicule requis.';
  if (!d.consentTerms) return 'Vous devez accepter les conditions.';
  return null;
}

export async function POST(req: Request) {
  let body: Body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'JSON invalide.' }, { status: 400 }); }
  const { type, data } = body;
  const leadId = str(body.leadId, 64);
  if (!data || !/^[\w-]{8,64}$/.test(leadId) || (type !== 'store' && type !== 'delivery')) return Response.json({ ok: false, error: 'Requête invalide.' }, { status: 400 });

  const error = type === 'store' ? validateStore(data as Partial<StorePayload>) : validateDelivery(data as Partial<DeliveryPayload>);
  if (error) return Response.json({ ok: false, error }, { status: 422 });

  const record = { leadId, type, receivedAt: new Date().toISOString(), ...data, phone: normalizePhone(str(data.phone)) };
  const line = JSON.stringify(record) + '\n';

  // 1) Forward to your CRM / Google Sheet / Zapier / n8n if configured.
  const hook = process.env.PARTNERS_WEBHOOK_URL;
  if (hook) fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(record) }).catch((e) => console.error('[partners] webhook failed', e));

  // 2) Append-only local log (latest line per leadId wins). On read-only hosts this falls back to stdout.
  try {
    const dir = path.join(process.cwd(), '.data');
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, `${type}-leads.jsonl`), line);
  } catch {
    console.log('[partners]', line.trim());
  }
  return Response.json({ ok: true, leadId });
}
