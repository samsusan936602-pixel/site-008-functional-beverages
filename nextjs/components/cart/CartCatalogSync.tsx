"use client";
import {useEffect} from 'react';
import {useCartStore} from '@/lib/store/cart';
import {reconcileCart,type CartCatalogProduct} from '@/lib/cart-catalog';
import {useToast} from '@/components/ui/Toast';
export function CartCatalogSync(){
  const {showToast}=useToast();
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/api/cart-catalog',{cache:'no-store',signal:controller.signal}).then(async response=>{
      if(!response.ok)throw new Error('Catalog unavailable');
      const catalog=await response.json() as CartCatalogProduct[];
      if(!Array.isArray(catalog))return;
      const previous=useCartStore.getState().items;
      if(!previous.length)return;
      const items=reconcileCart(previous,catalog);
      if(JSON.stringify(previous)===JSON.stringify(items))return;
      useCartStore.setState({items,itemCount:items.reduce((n,item)=>n+item.quantity,0),subtotal:items.reduce((n,item)=>n+item.price*item.quantity,0)});
      showToast('Your cart was updated with current prices and available products.','info');
    }).catch(()=>{/* Checkout independently validates current availability and prices. */});
    return()=>controller.abort();
  },[showToast]);
  return null;
}
