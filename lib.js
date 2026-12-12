(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Fractions=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
function read(x){const s=String(x).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));if(!/^\d{1,3}$/.test(s)||Number(s)===0)throw new Error('أدخل عددًا صحيحًا بين 1 و999 في كل خانة.');return BigInt(s);}
function decompose(n,d){let a=read(n),b=read(d);if(a>=b)throw new Error('أدخل كسرًا أصغر من 1: البسط أقل من المقام.');const rows=[];while(a>0n){const g=gcd(a,b);a/=g;b/=g;const q=(b+a-1n)/a;const numerator=a*q-b, denominator=b*q;const h=gcd(numerator,denominator);rows.push({before:`${a}/${b}`,unit:`1/${q}`,after:numerator?`${numerator/h}/${denominator/h}`:'0'});a=numerator/h;b=denominator/h; if(rows.length===15&&a>0n)return {rows,complete:false};}return {rows,complete:true};}
return {decompose};
}));
