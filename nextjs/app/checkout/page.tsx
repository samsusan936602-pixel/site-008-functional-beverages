import SecureCheckout from '@/components/SecureCheckout';
import { headers } from 'next/headers';
export const dynamic='force-dynamic';
export const metadata={title:'Checkout — Vaylen Commerce',robots:{index:false,follow:false}};
export default async function CheckoutPage(){const nonce=(await headers()).get('x-nonce')??undefined;return <SecureCheckout nonce={nonce}/>;}
