import sys,subprocess,glob,re
d,out=sys.argv[1],sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 9; w=int(sys.argv[4]) if len(sys.argv)>4 else 270
fs=sorted(glob.glob(d+'/*.jpg')+glob.glob(d+'/*.png'),key=lambda f:float(re.findall(r'([\d.]+)\.(?:jpg|png)$',f)[0].rstrip('.')))
n=len(fs);h=w*16//9
args=[];[args.extend(['-i',f]) for f in fs]
fc=''.join(f'[{i}]scale={w}:{h}[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(i%cols)*w}_{(i//cols)*h}' for i in range(n))+':fill=black'
subprocess.run(['ffmpeg','-v','error','-y',*args,'-filter_complex',fc,out],check=True);print(out,n)
