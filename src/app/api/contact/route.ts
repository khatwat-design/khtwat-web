import { NextRequest, NextResponse } from 'next/server';

const MAX = 4000;

function str(v: unknown, cap = MAX): string {
  if (typeof v !== 'string') return '';
  return v.slice(0, cap).trim();
}

function strList(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is string => typeof x === 'string')
    .map((s) => s.slice(0, 120).trim())
    .filter(Boolean);
}

function escapeTelegramHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

type ContactBody = {
  fullname: string;
  email: string;
  country: string;
  phone_code: string;
  whatsapp: string;
  store_url: string;
  product_category: string;
  store_age: string;
  orders_monthly: string;
  aov: string;
  has_campaigns: string;
  platforms: string[];
  main_problem: string;
  budget: string;
  goal_90: string;
  why_us: string;
  extra_info: string;
};

function parseBody(raw: unknown): ContactBody | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const fullname = str(o.fullname, 200);
  const email = str(o.email, 320);
  const country = str(o.country, 120);
  let phone_code = str(o.phone_code, 32);
  const whatsapp = str(o.whatsapp, 40);
  if (phone_code === '__other__') phone_code = '';
  if (!fullname || !email || !country || !whatsapp) return null;
  if (!phone_code || phone_code.length < 2) return null;
  return {
    fullname,
    email,
    country,
    phone_code,
    whatsapp,
    store_url: str(o.store_url, 2048),
    product_category: str(o.product_category),
    store_age: str(o.store_age, 120),
    orders_monthly: str(o.orders_monthly, 120),
    aov: str(o.aov, 120),
    has_campaigns: str(o.has_campaigns, 80),
    platforms: strList(o.platforms),
    main_problem: str(o.main_problem, 200),
    budget: str(o.budget, 120),
    goal_90: str(o.goal_90),
    why_us: str(o.why_us),
    extra_info: str(o.extra_info),
  };
}

async function appendGoogleSheet(payload: ContactBody): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEB_APP_URL;
  if (!url) return;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let json: { ok?: boolean } = {};
  try {
    json = JSON.parse(text) as { ok?: boolean };
  } catch {
    /* ignore */
  }
  if (!res.ok || json.ok === false) {
    throw new Error(`Google Sheet: ${res.status} ${text.slice(0, 200)}`);
  }
}

function buildTelegramText(p: ContactBody): string {
  const lines = [
    '<b>طلب جديد — نموذج التواصل</b>',
    '',
    `<b>الاسم:</b> ${escapeTelegramHtml(p.fullname)}`,
    `<b>البريد:</b> ${escapeTelegramHtml(p.email)}`,
    `<b>الدولة:</b> ${escapeTelegramHtml(p.country)}`,
    `<b>الواتساب:</b> ${escapeTelegramHtml(p.phone_code)} ${escapeTelegramHtml(p.whatsapp)}`,
    `<b>رابط المتجر:</b> ${escapeTelegramHtml(p.store_url || '—')}`,
    `<b>الفئة:</b> ${escapeTelegramHtml(p.product_category || '—')}`,
    `<b>عمر المتجر:</b> ${escapeTelegramHtml(p.store_age || '—')}`,
    `<b>الطلبات الشهرية:</b> ${escapeTelegramHtml(p.orders_monthly || '—')}`,
    `<b>AOV:</b> ${escapeTelegramHtml(p.aov || '—')}`,
    `<b>حملات سابقة:</b> ${escapeTelegramHtml(p.has_campaigns || '—')}`,
    `<b>المنصات:</b> ${escapeTelegramHtml(p.platforms.length ? p.platforms.join('، ') : '—')}`,
    `<b>المشكلة:</b> ${escapeTelegramHtml(p.main_problem || '—')}`,
    `<b>الميزانية:</b> ${escapeTelegramHtml(p.budget || '—')}`,
    `<b>هدف 90 يوم:</b> ${escapeTelegramHtml(p.goal_90 || '—')}`,
    `<b>لماذا نحن:</b> ${escapeTelegramHtml(p.why_us || '—')}`,
    `<b>معلومات إضافية:</b> ${escapeTelegramHtml(p.extra_info || '—')}`,
  ];
  let t = lines.join('\n');
  if (t.length > 4000) t = `${t.slice(0, 3997)}...`;
  return t;
}

async function sendTelegram(payload: ContactBody): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId =
    process.env.TELEGRAM_CHAT_ID?.trim() ||
    process.env.TELEGRAM_CHANNEL_ID?.trim() ||
    '';
  if (!token || !chatId) return;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildTelegramText(payload),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });
  const data = (await res.json()) as { ok?: boolean; description?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.description || `Telegram: ${res.status}`);
  }
}

export async function POST(req: NextRequest) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: 'طلب غير صالح' }, { status: 400 });
  }

  const payload = parseBody(raw);
  if (!payload) {
    return NextResponse.json({ error: 'الحقول المطلوبة ناقصة' }, { status: 400 });
  }

  const hasSheet = Boolean(process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim());
  const telegramChatId =
    process.env.TELEGRAM_CHAT_ID?.trim() ||
    process.env.TELEGRAM_CHANNEL_ID?.trim() ||
    '';
  const hasTg =
    Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()) &&
    Boolean(telegramChatId);

  if (!hasSheet && !hasTg) {
    return NextResponse.json(
      { error: 'الخادم غير مهيأ: أضف متغيرات البيئة في .env.local' },
      { status: 503 }
    );
  }

  const tasks: Promise<void>[] = [];
  if (hasSheet) tasks.push(appendGoogleSheet(payload));
  if (hasTg) tasks.push(sendTelegram(payload));

  try {
    await Promise.all(tasks);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'فشل الإرسال';
    return NextResponse.json({ error: msg }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
