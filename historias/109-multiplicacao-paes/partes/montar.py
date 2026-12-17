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
# [v110 rev2 · 0] os VERBOS da narração DERIVADOS do _timestamps.json: cada palavra cuja forma está em LEMAS vira [início, fim, palavra, sujeito, destino];
#   o SUJEITO sai da frase (SUJ_FRASE: quem age naquele trecho); ser/estar (é, são, tá) ficam de fora (estado, não ação), e 'acabou de acontecer' também (o sujeito é o milagre)
import json, re, unicodedata
TS=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/106_mateus-14-13-21_timestamps.json'))['timestamps']
LEMAS={'tentando':'tentar','ficar':'ficar','fica':'ficar','sabendo':'saber','pega':'pegar','vai':'ir','descobre':'descobrir','seguindo':'seguir','desembarca':'desembarcar',
 'vê':'ver','começa':'começar','curar':'curar','cai':'cair','chegam':'chegar','manda':'mandar','comprar':'comprar','precisa':'precisar','ir':'ir','dá':'dar','comer':'comer',
 'tem':'ter','traz':'trazer','faz':'fazer','sentar':'sentar','olha':'olhar','abençoa':'abençoar','parte':'partir','entrega':'entregar','irem':'ir','distribuindo':'distribuir',
 'come':'comer','juntam':'juntar','comendo':'comer'}   # ('acabou de acontecer': o sujeito é "isso", o milagre, não uma pessoa)
SUJ_FRASE=[(0,9.0,'jesus'),(9.0,12.2,'galera'),(12.2,18.5,'jesus'),(18.5,19.5,'tarde'),(19.5,21.2,'discípulos'),(21.2,25.4,'d1'),(25.4,30.36,'jesus'),(30.36,34.84,'d4'),
 (34.84,44.8,'jesus'),(44.8,46.2,'discípulos'),(46.2,49.86,'todo mundo'),(49.86,53.28,'discípulos'),(53.28,58.7,'homens'),(58.7,99,'todos')]
DEST={'entregar':'d4'}
VB=[]
for w in TS:
    f=re.sub(r'[^\wà-ú]','',w['word'].lower())
    if f in LEMAS:
        suj=[x[2] for x in SUJ_FRASE if x[0]<=w['start']<x[1]][0]; d=DEST.get(LEMAS[f])
        # [v110 rev3] a AÇÃO que o verbo declara (o sujeito tem de COMEÇÁ-LA na janela da palavra): sentar, pegar (o cesto) e comer (a mordida)
        ac={'sentar':'sentar','comer':'comer'}.get(LEMAS[f]) if f!='comer' else None
        if LEMAS[f]=='pegar' and w['start']>30: ac='pegar'
        VB.append(f"[{w['start']:.2f}, {w['end']:.2f}, '{f}', '{suj}', {repr(d) if d else 'null'}, {repr(ac) if ac else 'null'}]")
assert any("'sabendo'" in v for v in VB) and any("'cai'" in v for v in VB), VB
o+=["// [v110 rev2] gerado por montar.py a partir do _timestamps.json (não edite: mude LEMAS/SUJ_FRASE lá)", "const VERBOS_AUTO = ["+', '.join(VB)+"];"]
o+=["// instantes de AÇÃO (vê, cura, endireita, não, vocês, os pães e os peixes, traz, senta, pega, abençoa, parte, entrega, dá, come, doze)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [13.52, 16.8, 17.55, 27.31, 28.16, 28.85, 32.56, 33.36, 35.87, 37.6, 39.35, 41.84, 43.5, 43.95, 44.6, 48.16, 48.99, 50.72, 56.12];",
"const CORTES = [0, 4.56, 9.00, 12.20, 13.75, 14.60, 16.00, 18.50, 20.45, 23.25, 25.40, 28.64, 30.36, 34.84, 37.08, 39.00, 40.78, 43.10, 44.25, 45.08, 46.20, 48.52, 49.86, 53.28, 55.65, 56.84, 58.74, 60.84];"]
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
rep("if (_t > 33.8 && m.position.y > 0.05","if (_t > _migT0 + 0.6 && m.position.y > 0.05")
rep("function migalhas(t, t0, P0) { _migReg = [];","let _migT0 = 33.2;\nfunction migalhas(t, t0, P0) { _migT0 = t0; _migReg = [];")
rep("frente: p.bracoFrente || null","frente: p.bracoFrente || null, paoMao: p.paoMao || null, paoMordido: !!p.paoMordido")
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
