export const DEFAULT=['#E9DFCA','#A5A88B','#6A7556','#B06D52','#302C25'];
const hex=n=>Math.round(n).toString(16).padStart(2,'0');
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
// Group similar colors, then select common, distinct groups.
export function extractPalette(data,count=5){
 const bins=new Map();
 for(let i=0;i<data.length;i+=4){if(data[i+3]<128)continue; const rgb=[data[i],data[i+1],data[i+2]]; const key=rgb.map(x=>Math.floor(x/32)).join(','); const b=bins.get(key)||{sum:[0,0,0],n:0}; b.n++;rgb.forEach((v,j)=>b.sum[j]+=v);bins.set(key,b)}
 const candidates=[...bins.values()].sort((a,b)=>b.n-a.n).map(b=>b.sum.map(v=>v/b.n));
 const chosen=[];for(const c of candidates){if(chosen.every(x=>distance(x,c)>42))chosen.push(c);if(chosen.length===count)break;}
 // A monochrome image gets related tones rather than unrelated filler colors.
 if(!chosen.length)return DEFAULT.slice(0,count);
 const base=chosen[0];for(let i=0;chosen.length<count;i++){const f=[.75,.45,.2,-.25,-.5,-.75][i%6];chosen.push(base.map(v=>f>0?v+(255-v)*f:v*(1+f)));}
 return chosen.sort((a,b)=>b.reduce((s,v)=>s+v,0)-a.reduce((s,v)=>s+v,0)).map(rgb=>'#'+rgb.map(hex).join('').toUpperCase());
}
export function ink(color){const v=color.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]>.179?'#111111':'#FFFFFF'}
