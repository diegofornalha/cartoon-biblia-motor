# monta historias/104-mateus13-tesouro/main.js a partir do main.js aprovado da 099 + as partes [104] (de 101: W11, W12, família da expressão no corte)
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'../../099-mateus13-joio/main.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(253,'// ═════════ [099] LUGARES'),(435,'PEDRA14.visible = false;'),(436,'// ——— [099] ELENCO'),(463,''),(726,'const CITA'),(737,''),(1366,'const KEYS_I'),(1369,'const CORTES'),(1507,'// ═════════ [099] posições'),(1556,''),(1557,'function render'),(1585,'  _fogo = false'),(1586,'  let L;'),(1596,'  const parab'),(1598,'  if (t < 3.30) {'),(1942,'  }'),(1943,'  if (MOLDURA.visible)'),(2062,'  auditoria099(res, vis);'),(2085,'// ═════════ [099] AUDIT'),(2138,'// casos que'),(2221,'}'),(2222,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head.js'); o+=L(15,435)
o+=P('p_lugares.js'); o+=P('p_elenco.js')
o+=L(463,725)
o+=["const CITA = [",
"  [0.08, 0.40, ['jesus']],                 // \"Jesus tá ali\"",
"  [1.60, 2.28, ['d1', 'd2', 'd3']],        // \"com os discípulos\"",
"  [3.52, 3.76, ['d1', 'd2', 'd3']],        // \"a galera\"",
"  [12.64, 12.88, ['homem']],               // \"o cara acha\"",
"  [21.48, 22.08, ['negociante']],          // \"um negociante\"",
"  [26.64, 26.96, ['negociante']],          // \"o homem vai\"",
"  [42.28, 42.56, ['anjo1', 'anjo2']],      // \"com anjos\"",
"  [48.84, 49.12, ['jesus']],               // \"aí Jesus olha\"",
"  [49.76, 50.08, ['d1', 'd2', 'd3']],      // \"na cara deles\"",
"  [52.44, 53.04, ['d1', 'd2', 'd3']],      // \"e eles\"",
"  [57.36, 58.08, ['pai']],                 // \"pai de família\"",
"];"]
o+=L(737,1365)
o+=P('keys.js')
o+=["// instantes de AÇÃO (a palma sobe, o ouro brilha, a bolsa troca de mão, a pérola chega, o peixe cai no cesto e no mar, a cabeça vira, o broto cresce…)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.0, 7.3, 9.44, 12.3, 13.04, 13.9, 14.9, 16.75, 18.2, 18.5, 19.7, 24.24, 25.9, 28.15, 29.95, 30.62, 32.45, 34.5, 36.8, 38.08, 38.6, 39.25, 40.4, 42.7, 45.0, 46.5, 49.2, 51.2, 53.1, 54.2, 56.5, 59.0, 59.4, 60.1, 60.5, 61.9, 63.1, 66.8, 69.7, 70.64];",
"const CORTES = [0, 3.34, 6.38, 7.96, 11.30, 13.42, 14.60, 15.82, 17.38, 19.16, 20.34, 23.38, 25.64, 26.50, 29.22, 31.06, 33.06, 34.30, 36.26, 37.36, 39.94, 41.96, 44.34, 46.14, 48.54, 50.92, 52.36, 53.86, 55.00, 58.12, 64.44, 68.54];"]
o+=L(1370,1506)
o+=P('p_pos.js'); o+=L(1556,1585); o+=P('p_reset.js'); o+=L(1586,1597)
o+=P('p_render.js'); o+=L(1943,2061); o+=['  auditoria099(res, vis); auditoria104(res, vis);']; o+=L(2063,2084)
o+=P('p_a099.js'); o+=['']; o+=P('p_audit.js'); o+=['']; o+=P('p_teste.js'); o+=L(2222,2277)
s='\n'.join(o)
a="semOrelhas: !!p.semOrelhas });"; assert a in s; s=s.replace(a,"semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho });",1)
a="out.ks[k] = { alt: (qt[1] - qp[1]) / 2,"; assert a in s; s=s.replace(a,"out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2,")
a="for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;"; assert a in s
s=s.replace(a, a+"\n    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [100 rev / 101] a cara no corte é a mesma; a mudança acontece DENTRO do plano")
a="const mold = toon('#d8a640', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.12 });"; assert a in s; s=s.replace(a,"const mold = new THREE.MeshBasicMaterial({ color: '#d8a640', fog: false });   // [rev v105] a moldura dourada com o MESMO tom em todos os planos (sem luz da cena)")
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
