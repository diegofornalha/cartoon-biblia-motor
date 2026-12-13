import {execFileSync} from 'child_process';
const V=process.argv[2], w=108,h=192, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1e10});
const n=raw.length/fs, L=[], sky=[];
for(let f=0;f<n;f++){let s=0;const o=f*fs;for(let i=0;i<w*h;i++){s+=0.299*raw[o+3*i]+0.587*raw[o+3*i+1]+0.114*raw[o+3*i+2];}L.push(s/(w*h));
 // faixas de 5% da altura: média RGB, max-min, lum
 const bands=[];for(let b=0;b<20;b++){let r=0,g=0,bb=0,c=0;for(let y=Math.floor(b*h/20);y<Math.floor((b+1)*h/20);y++)for(let x=0;x<w;x++){const i=o+3*(y*w+x);r+=raw[i];g+=raw[i+1];bb+=raw[i+2];c++;}r/=c;g/=c;bb/=c;bands.push([r,g,bb]);}
 sky.push(bands);}
console.log('n',n,'max',Math.max(...L).toFixed(1),'at',(L.indexOf(Math.max(...L))/30).toFixed(2));
const wv=[];for(let i=0;i<n;i++){const s=L.slice(i,i+15);wv.push([Math.max(...s)-Math.min(...s),i/30]);}
wv.sort((a,b)=>b[0]-a[0]);console.log('var0.5s top',wv.slice(0,10).map(([d,t])=>d.toFixed(1)+'@'+t.toFixed(2)).join(' '));
for(let s=0;s<72;s+=2)console.log(s,L.slice(s*30,(s+2)*30).filter((_,i)=>i%6==0).map(v=>v.toFixed(0)).join(' '));
// céu cinza: faixas com max-min<25 e lum<230 (só candidatas; revisar se são céu)
const gray={};sky.forEach((bs,f)=>bs.forEach(([r,g,b],k)=>{const mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b;if(mm<25&&l<230){const key=k;(gray[key]=gray[key]||[]).push(f/30);}}));
for(const k in gray){const a=gray[k];console.log('faixa',k*5+'%','cinza em',a.length,'quadros',a[0].toFixed(2),'..',a[a.length-1].toFixed(2));}
// print band colors at sample times
for(const t of [0.5,3,8,12,16,40,38,43.5,46,51]){const bs=sky[Math.round(t*30)];console.log(t,bs.slice(0,10).map(([r,g,b])=>`${r|0},${g|0},${b|0}`).join(' | '));}
