import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';import F from '../lib.js';
const solve=F.decompose;
test('4/13 decomposes with a strictly increasing denominator',()=>{const r=solve(4,13);assert.equal(r.complete,true);assert.deepEqual(r.rows.map(x=>x.unit),['1/4','1/18','1/468']);assert.equal(r.rows.at(-1).after,'0');});
test('reduces before subtracting and handles a unit fraction',()=>{assert.deepEqual(solve(2,10).rows,[{before:'1/5',unit:'1/5',after:'0'}]);});
test('Arabic digits match',()=>assert.deepEqual(solve('٤','۱۳'),solve(4,13)));
test('rejects improper and malformed input',()=>{for(const [a,b] of [[3,3],[4,3]])assert.throws(()=>solve(a,b),/أصغر/);for(const [a,b] of [[0,3],[3,0],['x',3],[2.5,3],[1,1000]])assert.throws(()=>solve(a,b),/999/);});
test('the exact sum equals the input for small denominators',()=>{for(let q=2;q<=23;q++)for(let p=1;p<q;p++){const r=solve(p,q);assert.equal(r.complete,true);let a=0n,b=1n,last=1n;for(const x of r.rows){const d=BigInt(x.unit.split('/')[1]);assert.ok(d>last);last=d;a=a*d+b;b*=d;}assert.equal(a*BigInt(q),b*BigInt(p));}});
test('bounded work on all triples of input digits',()=>{const r=solve(987,991);assert.ok(r.rows.length<=15);assert.equal(r.complete,r.rows.at(-1).after==='0');});
test('browser wiring',()=>{const c={};c.self=c;vm.runInNewContext(readFileSync(new URL('../lib.js',import.meta.url),'utf8'),c);assert.equal(c.Fractions.decompose(4,13).rows.length,3);const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="lib\.js\?v=1"/);assert.match(h,/Fractions\.decompose/);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);});
