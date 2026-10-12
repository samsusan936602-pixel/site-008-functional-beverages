import { NextResponse } from 'next/server';
import { db } from '@/lib/payments/store';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export function GET(){try{db().prepare('SELECT 1').get();return NextResponse.json({status:'ok'},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({status:'unavailable'},{status:503});}}
