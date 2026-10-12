const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const ts=require('typescript');const vm=require('node:vm');
Object.defineProperty(globalThis,"localStorage",{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},configurable:true});
global.window={localStorage:global.localStorage};
const context={exports:{},require,console,localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/store/cart.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const store=context.exports.useCartStore;
test('cart totals update after additions and quantity changes',()=>{store.getState().addItem({id:'a',productId:'a',title:'Test',price:1234,image:'',variantTitle:'One'},2);assert.equal(store.getState().subtotal,2468);assert.equal(store.getState().itemCount,2);store.getState().updateQuantity('a',3);assert.equal(store.getState().subtotal,3702);store.getState().removeItem('a');assert.equal(store.getState().subtotal,0);});

