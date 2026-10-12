import {NextResponse} from 'next/server';
import {products} from '@/lib/data/products';
export const dynamic='force-dynamic';
export function GET(){return NextResponse.json(products.map(p=>({id:p.id,title:p.title,image:p.images[0]??'',variants:p.variants})),{headers:{'Cache-Control':'no-store'}});}
