// céu medido SÓ nos pixels de céu (regra 172, de 099/ceu099.mjs): por coluna, a partir de 5% da altura, desce enquanto o pixel é céu do MESMO tipo (azul ou dourado liso)
import {execFileSync} from 'child_process';
const V=process.argv[2], w=216, h=384, fs=w*h*3;
const raw=execFileSync('ffmpeg',['-v','error','-i',V,'-vf',`scale=${w}:${h}`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:2e10});
// [rev 6] "céu DOURADO" junto à franja = SÓ a paleta da luz/céu dourado (claro e amarelo: R ≥ 200, G ≥ 0,82 R, B ≤ 0,82 G, lum ≥ 180) — pele (G < 0,75 R),
//   barba e tijolo escuro não contam como céu (em 16,90 a pele do velho virava "céu" e a barba dele dava 92% do limite)
const dourado=(R,G,B,L)=>R>=200&&G>=0.82*R&&B<=0.82*G&&L>=180;
const n=raw.length/fs; let ruins=0, brancos=0, maxB=0, atB=null, q=0, minA=999, minD=999, atA=null, atD=null;
for(let f=0;f<n;f++){const o=f*fs; const bands=Array.from({length:20},()=>[0,0,0,0,0]), bandsD=Array.from({length:20},()=>[0,0,0,0,0]);   // [rev 2] AZUL e DOURADO em faixas separadas: a média de céu azul com a coluna dourada na mesma faixa não é céu cinza
  for(let x=Math.floor(w*0.06);x<w*0.94;x++) {let tipo=null; for(let y=Math.floor(h*0.05);y<h;y++){const i=o+3*(y*w+x),r=raw[i],g=raw[i+1],b=raw[i+2]; const az=b>r+15&&b>=g, dou=r>b+40&&r>=g&&g>b; if(!(az||dou)) break; const tp=az?'a':'d'; if(tipo===null) tipo=tp; else if(tp!==tipo) break; const B=(az?bands:bandsD)[Math.floor(y*20/h)]; B[0]+=r;B[1]+=g;B[2]+=b;B[3]++; if(az)B[4]++;}}
  // [rev 3] FRANJA NEUTRA: pixel sem cor (max−min < 25, lum 150–229: franja CLARA, não contorno de tinta) colado (até 2 px na horizontal; o quadro acusa com ≥ 60 px desses — contornos e roupas claras somam < 30) a céu azul (lum ≥ 70) ou dourado (lum ≥ 150) — a borda cinza de uma coluna de luz sobre o céu
  {let nf=0, ex=null, nb=0, exb=null; for(let y=Math.floor(h*0.05);y<h*0.7;y++) for(let x=2;x<w-2;x++){const i=o+3*(y*w+x),r=raw[i],g=raw[i+1],b=raw[i+2],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b; if(mm>=25||l<150) continue; const branco=l>=250;
    let ceu=false; for(const d of [-2,-1,1,2]){const j=o+3*(y*w+x+d),R=raw[j],G=raw[j+1],B=raw[j+2]; const L=0.299*R+0.587*G+0.114*B; if((B>R+15&&B>=G&&L>=70)||dourado(R,G,B,L)) {ceu=true;break;}} if(ceu&&branco){nb++; if(!exb) exb=[x,y,r,g,b,Math.round(l)];} else if(ceu&&l<230){nf++; if(!ex) ex=[x,y,r,g,b,Math.round(l)];}}
   // [rev 4] BRANCO ESTOURADO (lum ≥ 250, max−min < 25) colado ao céu: o tubo de neon em volta da coluna; acusa com ≥ 60 px
   if(nb>maxB){maxB=nb;atB=[f/30,exb];} if(nb>=60){brancos++; if(brancos<6||f%30===0) console.log('BRANCO ESTOURADO junto ao céu',(f/30).toFixed(2),nb,'px, ex.',JSON.stringify(exb));}
   }   // [rev 5] a FRANJA NEUTRA saiu daqui: a 216×384 a redução (5×) mistura azul e ouro de uma borda de 2 px em cinza — agora medida em RESOLUÇÃO CHEIA (abaixo)
  let tem=false; [...bands,...bandsD].forEach((B,k)=>{ k=k%20; if(B[3]<w*h/20*0.15) return; tem=true; const r=B[0]/B[3],g=B[1]/B[3],b=B[2]/B[3],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b, az=B[4]>B[3]/2;
    if(az&&mm<minA){minA=mm;atA=[f/30,k*5,Math.round(l)];} if(!az&&mm<minD){minD=mm;atD=[f/30,k*5,Math.round(l)];}
    if(mm<25&&l<230){ruins++; if(ruins<6) console.log('CÉU CINZA',(f/30).toFixed(2),'faixa',k*5+'%',mm.toFixed(0),l.toFixed(0));}});
  if(tem) q++;}
console.log('quadros com céu medido',q,'de',n,'| azul: menor max−min',minA.toFixed(1),atA?`em ${atA[0].toFixed(2)} s faixa ${atA[1]}% lum ${atA[2]}`:'','| dourado: menor max−min',minD.toFixed(1),atD?`em ${atD[0].toFixed(2)} s faixa ${atD[1]}% lum ${atD[2]}`:'','| faixas cinza',ruins,'| quadros com branco estourado junto ao céu (≥60 px)',brancos,'| maior',maxB,atB?`px em ${atB[0].toFixed(2)} s ${JSON.stringify(atB[1])}`:'');

// [rev 5] FRANJA NEUTRA em RESOLUÇÃO CHEIA (1080×1920, quadro a quadro): conta só pixels de CORRIDAS horizontais neutras (max−min < 25, lum 150–229) de ≥ 3 px de largura [rev 6: era 6; conta também franjas de 3–5 px]
//   com céu azul (lum ≥ 70) ou dourado (lum ≥ 150) a até 2 px de uma das pontas — uma FAIXA cinza junto ao céu (≥ 3 px), não a borda de 1–2 px de antisserrilhado; linhas de 5% a 70% da altura,
//   de 2 em 2 (contagem × 2). O quadro acusa com ≥ 1500 px (= os 60 px de 216×384 × 25)
import {spawn} from 'child_process';
await new Promise(res=>{ const W=1080,H=1920,FS=W*H*3; const p=spawn('ffmpeg',['-v','error','-i',V,'-f','rawvideo','-pix_fmt','rgb24','-']); let buf=Buffer.alloc(0), f=0, fr=0, maxF=0, atF=null;
  const ceuPx=(F,x,y)=>{ if(x<0||x>=W) return false; const j=3*(y*W+x),R=F[j],G=F[j+1],B=F[j+2],L=0.299*R+0.587*G+0.114*B; return (B>R+15&&B>=G&&L>=70)||dourado(R,G,B,L); };
  const quadro=F=>{ let nf=0, ex=null, larg=0;
    for(let y=Math.floor(H*0.05);y<H*0.7;y+=2){ let run=0; for(let x=0;x<=W;x++){ let neu=false; if(x<W){const i=3*(y*W+x),r=F[i],g=F[i+1],b=F[i+2],mm=Math.max(r,g,b)-Math.min(r,g,b),l=0.299*r+0.587*g+0.114*b; neu=mm<25&&l>=150&&l<230;}
        if(neu){run++; continue;} if(run>=3){ const x0=x-run, x1=x-1; let c=false; for(const d of [1,2]) if(ceuPx(F,x0-d,y)||ceuPx(F,x1+d,y)) c=true; if(c){nf+=2*run; if(run>larg){larg=run; ex=[x0,y,run];}} } run=0; } }
    if(nf>maxF){maxF=nf;atF=[f/30,ex];} if(nf>=1500){fr++; if(fr<6||f%30===0) console.log('FRANJA NEUTRA (resolução cheia)',(f/30).toFixed(2),nf,'px, faixa mais larga',JSON.stringify(ex));} };
  p.stdout.on('data',d=>{ buf=Buffer.concat([buf,d]); while(buf.length>=FS){ quadro(buf.subarray(0,FS)); buf=buf.subarray(FS); f++; } });
  p.on('close',()=>{ console.log('FRANJA NEUTRA em resolução cheia (corridas ≥ 3 px junto ao céu): quadros que acusam (≥ 1500 px)',fr,'de',f,'| maior',maxF,'px',atF?`em ${atF[0].toFixed(2)} s, faixa [x0,y,largura] ${JSON.stringify(atF[1])}`:''); res(); }); });
