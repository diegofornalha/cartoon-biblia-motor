# monta historias/109-multiplicacao-paes/main.js a partir do main.js APROVADO da 106 (partes/base106.js: infraestrutura e auditoria) + as partes [109]
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'base106.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(13,''),(243,''),(246,''),(281,''),(356,'MOLDURA.traverse'),(360,''),(376,''),(1273,'const KEYS_I'),(1277,'const inicioPlano'),(1279,'const DIR'),(1414,''),(1482,'function render'),(1746,''),(1859,'  auditoria106(res, vis);'),(1890,'// ═════════ [106] AUDIT'),(1926,'  // (V8'),(1989,'}'),(1990,"if (TESTE === 'keysBuraco')"),(1992,'// casos que'),(2052,'function closeA2')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:80])
for n in (243,246,281,360,376,1414,1746): print(n, src[n-1][:90])
o=[]
o+=P('p_head.js'); o+=L(13,242); o+=L(246,280)
o+=P('p_lugares.js'); o+=[src[355]]; o+=P('p_elenco.js')
o+=L(376,1272)
o+=P('keys.js')
o+=["// instantes de AÇÃO (vê, cura, endireita, não, vocês, os pães e os peixes, traz, senta, pega, abençoa, parte, entrega, dá, come, doze)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [13.52, 16.8, 17.55, 27.31, 28.16, 28.85, 32.56, 33.36, 35.87, 37.6, 39.35, 41.84, 43.2, 44.32, 47.15, 48.16, 50.72];",
"const CORTES = [0, 4.56, 9.00, 12.20, 14.60, 16.00, 18.50, 20.45, 23.25, 25.40, 28.64, 30.36, 34.84, 37.08, 39.00, 40.78, 43.10, 46.20, 48.52, 49.86, 53.28, 56.84, 58.74, 60.84];"]
o+=L(1277,1278)
o+=["const DIR = { parte: 1 };   // [regra 104] o barco PARTE para a DIREITA (a cidade fica à esquerda); a galera anda para o mesmo lado"]
o+=L(1280,1413)
o+=P('p_pos.js'); o+=P('p_render.js')
o+=L(1746,1858); o+=['  auditoria109(res, vis);']; o+=L(1860,1889)
o+=P('p_audit.js'); o+=L(1926,1989); o+=['']; o+=P('p_teste.js'); o+=L(2056,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 68.0;   // áudio (67,20) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 63.8;   // áudio (62,96) + respiro de 0,8 s do render.sh")
# [109] sentado no chão em rampa (p.chao 0..1, regra 2): o corpo desce 330 × chao
rep("sd: p.chao && !p.ajoelhado ? 2.2 :","sd: p.chao && !p.ajoelhado ? 2.2 * (p.chao === true ? 1 : clamp(+p.chao)) :")
rep("if (_t > 33.8 && m.position.y > 0.05","if (_t > _migT0 + 0.6 && m.position.y > 0.05")
rep("function migalhas(t, t0, P0) { _migReg = [];","let _migT0 = 33.2;\nfunction migalhas(t, t0, P0) { _migT0 = t0; _migReg = [];")
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
