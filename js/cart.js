/* Standalone cart helpers; storage access is guarded for privacy-mode/browser restrictions. */
(function(){
"use strict";
const KEY="cc_cart_v2";
function read(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(error){return[]}}
function write(items){try{localStorage.setItem(KEY,JSON.stringify(items));return true}catch(error){return false}}
window.CCCart={items:read,count:()=>read().reduce((n,item)=>n+(Number(item.qty)||0),0),subtotal:()=>read().reduce((n,item)=>n+(Number(item.unitPrice)||0)*(Number(item.qty)||0),0),clear:()=>write([]),save:write};
})();