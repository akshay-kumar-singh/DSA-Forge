import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import GovtPrep from '@/lib/models/GovtPrep';

// Same static user as /api/google and /api/practice until auth exists.
const USER_ID = '00000000-0000-0000-0000-000000000000';

/** Settings alone (start date, pace, next exam) are not work: only ticks, notes, answers and scores are. */
function isEmptyState(data: unknown): boolean {
  const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>;
  const size = (v: unknown) => (Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0);
  return ['done', 'current', 'notes', 'journal', 'stats', 'attempts', 'logged', 'answers'].every(k => size(d[k]) === 0);
}

const parse = (payload: string): unknown => { try { return JSON.parse(payload); } catch { return null; } };

export async function GET() {
  try {
    await connectToDatabase();
    const doc = await GovtPrep.findOne({ userId: USER_ID }).lean<{ payload?: string; updatedAt?: Date }>();
    if (!doc) return NextResponse.json({ data: null });
    return NextResponse.json({ data: parse(doc.payload || 'null'), updatedAt: doc.updatedAt ?? null });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error fetching Govt Prep:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const data = body?.data ?? {};
    const payload = JSON.stringify(data);
    if (payload.length > 12_000_000) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
    }
    // Never blank real work: an empty payload can only be a bug or a half-loaded client.
    if (isEmptyState(data)) {
      const existing = await GovtPrep.findOne({ userId: USER_ID }).lean<{ payload?: string }>();
      if (existing?.payload && !isEmptyState(parse(existing.payload))) {
        return NextResponse.json({ success: true, skipped: 'refused to overwrite saved work with an empty payload' });
      }
    }
    const doc = await GovtPrep.findOneAndUpdate(
      { userId: USER_ID },
      { userId: USER_ID, payload },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    return NextResponse.json({ success: true, updatedAt: doc.updatedAt });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error saving Govt Prep:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
