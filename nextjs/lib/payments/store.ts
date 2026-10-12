import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, chmodSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { randomBytes, randomUUID, createHash, timingSafeEqual } from 'node:crypto';
import { CheckoutError, transitionAllowed, type Address, type PaymentState, type Quote } from './core';

export type Order = { id: string; invoice: string; access_hash: string; checkout_key: string; fingerprint: string; created: number; expires: number; checked: number; state: PaymentState; transaction_id: string | null; snapshot: string; response_code: number | null };
export type Snapshot = { quote: Quote; email: string; billing: Address; shipping: Address };
let database: DatabaseSync | undefined;
export function db() {
  if (database) return database;
  const log = process.env.PAYMENT_EVENT_LOG_PATH;
  if (!log || !path.isAbsolute(log)) throw new Error('Payment storage not configured');
  const directory = path.dirname(log);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  chmodSync(directory, 0o700);
  const filename = path.join(directory, 'orders.sqlite');
  database = new DatabaseSync(filename);
  chmodSync(filename, 0o600);
  database.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, invoice TEXT UNIQUE NOT NULL, access_hash TEXT NOT NULL, checkout_key TEXT UNIQUE NOT NULL, fingerprint TEXT NOT NULL, created INTEGER NOT NULL, expires INTEGER NOT NULL, checked INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, transaction_id TEXT UNIQUE, snapshot TEXT NOT NULL, response_code INTEGER);
    CREATE TABLE IF NOT EXISTS events (id TEXT PRIMARY KEY, event_type TEXT NOT NULL, transaction_id TEXT NOT NULL, received INTEGER NOT NULL, processed INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS refunds (transaction_id TEXT PRIMARY KEY, order_id TEXT NOT NULL, cents INTEGER NOT NULL, status TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS notices (id TEXT PRIMARY KEY, order_id TEXT NOT NULL, state TEXT NOT NULL, sent INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS limits (key TEXT PRIMARY KEY, started INTEGER NOT NULL, count INTEGER NOT NULL);`);
  return database;
}
export const digest = (value: string) => createHash('sha256').update(value).digest('hex');
export function getOrder(id: string): Order | undefined { return db().prepare('SELECT * FROM orders WHERE id=?').get(id) as Order | undefined; }
export function authorizedOrder(id: string, access: string) {
  const order = getOrder(id);
  if (!order || !access || !timingSafeEqual(Buffer.from(order.access_hash, 'hex'), Buffer.from(digest(access), 'hex'))) throw new CheckoutError('This order session is not available.');
  return order;
}
export function createOrder(snapshot: Snapshot, checkoutKey: string, access: string) {
  const fingerprint = digest(JSON.stringify(snapshot));
  const existing = db().prepare('SELECT * FROM orders WHERE checkout_key=?').get(checkoutKey) as Order | undefined;
  if (existing) {
    authorizedOrder(existing.id, access);
    if (existing.fingerprint !== fingerprint) throw new CheckoutError('Your cart or address changed. Start a new checkout.');
    return existing;
  }
  const id = randomUUID();
  const invoice = 'V' + randomBytes(9).toString('hex').toUpperCase();
  const now = Date.now();
  db().prepare('INSERT INTO orders (id,invoice,access_hash,checkout_key,fingerprint,created,expires,state,snapshot) VALUES (?,?,?,?,?,?,?,?,?)').run(id, invoice, digest(access), checkoutKey, fingerprint, now, now + 15 * 60_000, 'created', JSON.stringify(snapshot));
  return getOrder(id)!;
}
export function claimOrder(id: string) {
  return Number(db().prepare("UPDATE orders SET state='submitting' WHERE id=? AND state='created' AND expires>?").run(id, Date.now()).changes) === 1;
}
export function updateOrder(id: string, state: PaymentState, transactionId?: string, responseCode?: number) {
  const current=getOrder(id);
  if(!current||!transitionAllowed(current.state,state))return;
  if(current.transaction_id&&transactionId&&current.transaction_id!==transactionId)throw new Error('Transaction binding mismatch');
  db().prepare('UPDATE orders SET state=?,transaction_id=COALESCE(?,transaction_id),response_code=COALESCE(?,response_code),checked=? WHERE id=? AND state=?').run(state, transactionId ?? null, responseCode ?? null, Date.now(), id,current.state);
}
export function recordEvent(eventType: string, order: Order, amount?: number) {
  const entry = { receivedAt: new Date().toISOString(), eventType, transactionId: order.transaction_id, merchantReference: order.invoice, responseCode: order.response_code, amount: (amount ?? (JSON.parse(order.snapshot) as Snapshot).quote.total) / 100, currency: 'USD', status: order.state };
  appendFileSync(process.env.PAYMENT_EVENT_LOG_PATH!, JSON.stringify(entry) + '\n', { mode: 0o600 });
}
export function limit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  db().prepare('DELETE FROM limits WHERE started<?').run(now - 24 * 3600_000);
  const row = db().prepare('SELECT started,count FROM limits WHERE key=?').get(key) as {started:number;count:number}|undefined;
  if (!row || row.started < now - windowMs) db().prepare('INSERT OR REPLACE INTO limits VALUES (?,?,1)').run(key, now);
  else {
    if (row.count >= max) throw new CheckoutError('Too many attempts. Please wait before trying again.');
    db().prepare('UPDATE limits SET count=count+1 WHERE key=?').run(key);
  }
}
