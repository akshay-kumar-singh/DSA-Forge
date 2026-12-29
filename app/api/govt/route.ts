import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import GovtPrep from '@/lib/models/GovtPrep';
import { TOPIC_IDS, type Done } from '@/lib/govt/topics';
import { STEP_IDS } from '@/lib/govt/guides';
import { applyChanges, type Changes } from '@/lib/govt/ticks';

// Same static user as /api/google and /api/practice until auth exists.
const USER_ID = '00000000-0000-0000-0000-000000000000';

type Saved = { done?: Done } & Record<string, unknown>;

/** The saved document, or null when there is none. An unreadable one is an error: it must not be replaced by a few new ticks. */
async function readSaved(): Promise<Saved | null> {
  const doc = await GovtPrep.findOne({ userId: USER_ID }).lean<{ payload?: string }>();
  return doc ? JSON.parse(doc.payload || '{}') ?? {} : null;
}

function readChanges(raw: unknown): Changes | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out: Changes = {};
  for (const [id, day] of Object.entries(raw)) {
    if (!TOPIC_IDS.has(id) && !STEP_IDS.has(id)) continue;
    if (day === null || (typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day))) out[id] = day;
  }
  return out;
}

function failed(what: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error ${what} Govt Prep:`, message);
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function GET() {
  try {
    await connectToDatabase();
    const saved = await readSaved();
    return NextResponse.json({ done: saved ? saved.done ?? {} : null });
  } catch (error: unknown) {
    return failed('fetching', error);
  }
}

/** Takes changes, not the whole list, so a page that has not loaded everything cannot wipe ticks. */
export async function POST(req: Request) {
  try {
    const changes = readChanges((await req.json())?.changes);
    if (!changes) return NextResponse.json({ error: 'Expected { changes }' }, { status: 400 });
    await connectToDatabase();
    const saved = await readSaved();
    const done = applyChanges(saved?.done ?? {}, changes);
    await GovtPrep.updateOne(
      { userId: USER_ID },
      { $set: { payload: JSON.stringify({ ...saved, done }) } },
      { upsert: true, setDefaultsOnInsert: true },
    );
    return NextResponse.json({ done });
  } catch (error: unknown) {
    return failed('saving', error);
  }
}
