import {execFileSync} from 'child_process';
for (const f of process.argv.slice(2)) {
  const raw = execFileSync('ffmpeg',['-v','error','-i',f,'-vf','scale=54:96,format=gray','-f','rawvideo','-'],{maxBuffer:1<<30});
  const n = 54*96, N = raw.length/n, a=[];
  for (let i=0;i<N;i++){let s=0;for(let j=0;j<n;j++)s+=raw[i*n+j];a.push(s/n);}
  const d=[];for(let i=1;i<N-1;i++) if(a[i-1]-a[i]>3&&a[i+1]-a[i]>3&&Math.abs(a[i-1]-a[i+1])<2) d.push(i);
  console.log(f.split('/').slice(-2,-1)[0], N, JSON.stringify(d.slice(0,12)));
}
