// céu medido SÓ nos pixels de céu (de 100/ceu.mjs): pixel com azul dominante (b > r + 15 e b ≥ g) acima do 1º pixel não-céu de cada coluna; por faixa de 5%: média RGB, max−min, luminância
// [103] com a MOLDURA dourada (metáfora): as bordas de 4,5% são a moldura — pula a moldura e mede o céu dentro dela
import {execFileSync} from 'child_process';
const V=process.argv[2], w=216, h=384, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs; let ruins=0, quadrosCeu=0, minSpread=999, at=null, nPix=0;
for(let f=0;f<n;f++){const o=f*fs; const bands=Array.from({length:20},()=>[0,0,0,0]);
  const c0=o+3*(1*w+(w>>1)), mol=raw[c0]>140&&raw[c0+2]<120&&raw[c0]>raw[c0+2]+50, m0=mol?Math.ceil(0.045*h):0, mx=mol?Math.ceil(0.045*w):0;
  for(let x=mx;x<w-mx;x++) for(let y=m0;y<h;y++){const i=o+3*(y*w+x),r=raw[i],g=raw[i+1],b=raw[i+2]; if(!(b>r+15&&b>=g)) break; const B=bands[Math.floor(y*20/h)]; B[0]+=r;B[1]+=g;B[2]+=b;B[3]++;}
  let tem=false; bands.forEach((B,k)=>{ if(B[3]<w*h/20*0.15) return; tem=true; nPix+=B[3]; const r=B[0]/B[3],g=B[1]/B[3],b=B[2]/B[3],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b;
    if(mm<minSpread){minSpread=mm;at=[f/30,k*5,Math.round(l)];} if(mm<25&&l<230){ruins++; if(ruins<6) console.log('CÉU CINZA',(f/30).toFixed(2),'faixa',k*5+'%',mm.toFixed(0),l.toFixed(0));}});
  if(tem) quadrosCeu++;}
console.log('quadros com céu',quadrosCeu,'de',n,'| menor max−min no céu',minSpread.toFixed(1),'em',at?at[0].toFixed(2):'-','s faixa',at?at[1]+'%':'-','lum',at?at[2]:'-','| faixas cinza',ruins);
