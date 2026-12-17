// céu medido SÓ nos pixels de céu (regra 172, de 099/ceu099.mjs): por coluna, a partir de 5% da altura, desce enquanto o pixel é céu do MESMO tipo (azul ou dourado liso)
import {execFileSync} from 'child_process';
const V=process.argv[2], w=216, h=384, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
const n=raw.length/fs; let ruins=0, q=0, minA=999, minD=999, atA=null, atD=null;
for(let f=0;f<n;f++){const o=f*fs; const bands=Array.from({length:20},()=>[0,0,0,0,0]), bandsD=Array.from({length:20},()=>[0,0,0,0,0]);   // [rev 2] AZUL e DOURADO em faixas separadas: a média de céu azul com a coluna dourada na mesma faixa não é céu cinza
  for(let x=Math.floor(w*0.06);x<w*0.94;x++) {let tipo=null; for(let y=Math.floor(h*0.05);y<h;y++){const i=o+3*(y*w+x),r=raw[i],g=raw[i+1],b=raw[i+2]; const az=b>r+15&&b>=g, dou=r>b+40&&r>=g&&g>b; if(!(az||dou)) break; const tp=az?'a':'d'; if(tipo===null) tipo=tp; else if(tp!==tipo) break; const B=(az?bands:bandsD)[Math.floor(y*20/h)]; B[0]+=r;B[1]+=g;B[2]+=b;B[3]++; if(az)B[4]++;}}
  let tem=false; [...bands,...bandsD].forEach((B,k)=>{ k=k%20; if(B[3]<w*h/20*0.15) return; tem=true; const r=B[0]/B[3],g=B[1]/B[3],b=B[2]/B[3],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b, az=B[4]>B[3]/2;
    if(az&&mm<minA){minA=mm;atA=[f/30,k*5,Math.round(l)];} if(!az&&mm<minD){minD=mm;atD=[f/30,k*5,Math.round(l)];}
    if(mm<25&&l<230){ruins++; if(ruins<6) console.log('CÉU CINZA',(f/30).toFixed(2),'faixa',k*5+'%',mm.toFixed(0),l.toFixed(0));}});
  if(tem) q++;}
console.log('quadros com céu medido',q,'de',n,'| azul: menor max−min',minA.toFixed(1),atA?`em ${atA[0].toFixed(2)} s faixa ${atA[1]}% lum ${atA[2]}`:'','| dourado: menor max−min',minD.toFixed(1),atD?`em ${atD[0].toFixed(2)} s faixa ${atD[1]}% lum ${atD[2]}`:'','| faixas cinza',ruins);
