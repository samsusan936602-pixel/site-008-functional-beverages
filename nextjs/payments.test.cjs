const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const crypto = require('node:crypto');
const context = {exports:{}, require, Buffer, Intl};
const file = 'lib/payments/core.ts';
if(fs.existsSync(file)) vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,context);
const c = context.exports;
const address={firstName:'Jane',lastName:'Buyer',street:'123 Main Street',city:'South Jordan',state:'UT',zip:'84095',country:'US'};
const catalog=[{id:'p',title:'Product',variants:[{id:'v',title:'Single',price:2999,available:true}]}];
test('server pricing ignores client money and applies shipping threshold, zero tax',()=>{assert.equal(typeof c.quote,'function');const q=c.quote([{productId:'p',variantId:'v',quantity:2,price:1}],catalog);assert.equal(q.total,6793);assert.equal(q.tax,0);assert.equal(c.quote([{productId:'p',variantId:'v',quantity:3}],catalog).shipping,0);assert.throws(()=>c.quote([{productId:'p',variantId:'v',quantity:-1}],catalog));assert.throws(()=>c.quote([{productId:'p',variantId:'bad',quantity:1}],catalog));});
test('address failures identify address and enforce US shipping',()=>{assert.equal(typeof c.address,'function');assert.equal(c.address(address,true).state,'UT');assert.throws(()=>c.address({...address,state:'Utah'},true),/two-letter/);assert.throws(()=>c.address({...address,zip:'00000'},true),/ZIP/);assert.throws(()=>c.address({...address,country:'CA'},true),/United States/);assert.equal(c.address({...address,state:'ON',zip:'M5V 2T6',country:'CA'},false).country,'CA');});
test('signature uses raw bytes and literal key text, accepts case-insensitive digest, rejects tampering',()=>{assert.equal(typeof c.validSignature,'function');const key='AB'.repeat(64),raw=Buffer.from('{"id":1}');const sig='sha512='+crypto.createHmac('sha512',Buffer.from(key,'utf8')).update(raw).digest('hex');assert.equal(c.validSignature(raw,sig,key),true);assert.equal(c.validSignature(raw,sig.toUpperCase(),key),true);assert.equal(c.validSignature(Buffer.from('{"id":2}'),sig,key),false);assert.equal(c.validSignature(raw,'sha512=bad',key),false);});
test('gateway statuses distinguish approval, capture, settlement, and review',()=>{assert.equal(typeof c.paymentState,'function');assert.equal(c.paymentState('authorizedPendingCapture',1),'authorized');assert.equal(c.paymentState('capturedPendingSettlement',1),'captured');assert.equal(c.paymentState('settledSuccessfully',1),'settled');assert.equal(c.paymentState('underReview',4),'held');assert.equal(c.paymentState('capturedPendingSettlement',2),'declined');assert.equal(c.paymentState('unknown',1),'verifying');});


test('hex-decoded key signatures do not match the gateway webhook protocol',()=>{const key='AB'.repeat(64),raw=Buffer.from('{}');const wrong='sha512='+crypto.createHmac('sha512',Buffer.from(key,'hex')).update(raw).digest('hex');assert.equal(c.validSignature(raw,wrong,key),false)});

