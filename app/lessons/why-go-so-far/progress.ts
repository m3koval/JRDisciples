'use client';
import {useSyncExternalStore} from 'react';
import puzzles from './puzzles.json';
export type Lang='en'|'ru';
export type Progress={code:string[];found:string[];gifts:string[];path:number[][]};
export const fresh=():Progress=>({code:[],found:[],gifts:[],path:[puzzles.route.start]});
export const same=(a:number[],b:number[])=>a.length===2&&a[0]===b[0]&&a[1]===b[1];
export function validMove(path:number[][],next:number[]){const r=puzzles.route,last=path[path.length-1];return next.length===2&&next.every(Number.isInteger)&&next[0]>=0&&next[0]<r.rows&&next[1]>=0&&next[1]<r.cols&&Math.abs(last[0]-next[0])+Math.abs(last[1]-next[1])===1&&!path.some(p=>same(p,next))&&!r.blocks.some(p=>same(p,next))&&path.length<=r.steps&&(!same(next,r.checks[1])||path.some(p=>same(p,r.checks[0])))&&!same(last,r.finish);}
export function normalize(value:unknown,l:Lang):Progress{const p=fresh();if(!value||typeof value!=='object')return p;const v=value as Partial<Progress>;
 if(Array.isArray(v.code))p.code=puzzles.code[l].encoded.flat().map((_,i)=>typeof v.code?.[i]==='string'?v.code[i].toUpperCase().replace(/[^A-ZА-ЯЁ]/g,'').slice(0,1):'');
 for(const k of ['found','gifts'] as const)if(Array.isArray(v[k]))p[k]=[...new Set(v[k].filter(x=>puzzles.search[l].words.includes(x)))];
 if(Array.isArray(v.path)&&Array.isArray(v.path[0])&&same(v.path[0],puzzles.route.start)){for(const n of v.path.slice(1)){if(!Array.isArray(n)||!validMove(p.path,n))break;p.path.push(n);}}
 return p;
}
const initial={en:fresh(),ru:fresh(),temporary:false,ready:false};let state=initial;
const listeners=new Set<()=>void>();let loaded=false;
export const key=(l:Lang)=>`jd-why-go-so-far-v1-${l}`;
function subscribe(fn:()=>void){listeners.add(fn);if(!loaded){loaded=true;let temporary=false;const read=(l:Lang)=>{try{return normalize(JSON.parse(localStorage.getItem(key(l))||'null'),l);}catch{temporary=true;return fresh();}};const en=read('en'),ru=read('ru');state={en,ru,temporary,ready:true};queueMicrotask(()=>listeners.forEach(f=>f()));}return()=>{listeners.delete(fn);};}
export function update(l:Lang,p:Partial<Progress>){const next=normalize({...state[l],...p},l);state={...state,[l]:next};try{localStorage.setItem(key(l),JSON.stringify(next));}catch{state={...state,temporary:true};}listeners.forEach(f=>f());}
export function useProgress(){return useSyncExternalStore(subscribe,()=>state,()=>initial);}
