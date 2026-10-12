import type { CartItem } from './store/cart';
export type CartCatalogProduct={id:string;title:string;image:string;variants:{id:string;title:string;price:number;available:boolean}[]};
export function reconcileCart(items:CartItem[],catalog:CartCatalogProduct[]):CartItem[]{
  return items.flatMap(item=>{
    const product=catalog.find(p=>p.id===item.productId);
    const variant=product?.variants.find(v=>`${product.id}-${v.id}`===item.id);
    if(!product||!variant?.available||!Number.isSafeInteger(variant.price)||variant.price<=0||!Number.isInteger(item.quantity)||item.quantity<1)return [];
    return [{...item,title:product.title,price:variant.price,image:product.image,variantTitle:variant.title}];
  });
}
