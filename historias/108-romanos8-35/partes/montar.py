# monta historias/108-romanos8-35/main.js a partir do main.js APROVADO da 104 (infraestrutura e auditoria) + as partes [108]
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'../../104-mateus13-tesouro/main.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(23,''),(443,'PEDRA14.visible = false;'),(444,'// ═════════ [104] LUGARES'),(671,'// ——— [104] ELENCO'),(694,''),(957,'const CITA'),(969,'];'),(1599,'// palavras-chave'),(1601,'// instantes de AÇÃO'),(1604,'const inicioPlano'),(1741,'// ═════════ [104] posições'),(1822,''),(1823,'function render'),(1852,'  // [104] os adereços'),(1858,'  let L;'),(1870,'  const FALA_L'),(2214,'  }'),(2215,'  if (MOLDURA.visible)'),(2334,'  auditoria099(res, vis); auditoria104'),(2358,'// ═════════ [099] AUDIT'),(2411,'// ═════════ [104] AUDIT'),(2493,'// casos que'),(2570,'}'),(2571,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco.js')
o+=L(694,956)
o+=["const CITA = [",
"  [0.08, 0.28, ['paulo']],                    // \"Paulo tá ali\"",
"  [1.33, 1.68, ['vizinha', 'fiel', 'moco']],  // \"pros cristãos\"",
"  [2.72, 2.96, ['vizinha', 'fiel', 'moco']],  // \"a galera\"",
"  [7.12, 7.87, ['paulo']],                    // \"ele solta\"",
"  [21.96, 22.88, ['paulo']],                  // \"ele mesmo responde\"",
"  [28.00, 28.32, ['paulo']],                  // \"ele não finge\"",
"  [29.60, 30.24, ['paulo']],                  // \"ele só vira\"",
"  [37.52, 38.00, ['paulo']],                  // \"ele fecha\"",
"  [39.39, 39.76, ['paulo']],                  // \"eu tenho\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// instantes de AÇÃO (a pena para, a luz cresce, a nuvem chega, a mão aperta, o joelho desce, a cabeça balança, a chama apaga, o broto cresce, as pedras caem…)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.8, 5.0, 5.6, 7.36, 10.5, 13.12, 14.2, 15.2, 16.45, 18.6, 20.64, 23.4, 25.4, 28.4, 29.04, 30.0, 31.3, 32.5, 33.68, 36.0, 37.76, 38.4, 38.6, 39.6, 41.04, 41.76, 45.04, 46.24, 47.08, 48.6, 50.6, 50.88, 52.12, 56.32, 57.8, 59.52];",
"const CORTES = [0, 1.26, 4.62, 6.94, 9.00, 11.80, 13.08, 14.84, 15.86, 17.22, 18.04, 19.08, 21.72, 24.90, 26.94, 31.22, 33.30, 34.70, 37.34, 39.38, 40.82, 42.22, 43.06, 44.12, 46.16, 46.98, 47.98, 50.20, 53.50, 57.18];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=L(1858,1869)
o+=P('p_render.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=['']; o+=P('p_teste.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh")
# [rev 1 · regra 187] P2: objeto ATRÁS da câmera (ou antes do plano near) não está em primeiro plano (a caixa projetada dele é lixo)
rep("const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);", "const cb = caixaTela([o.m]); if (!cb || cb.atras) continue; const dO = prof(o.m.position); if (dO < cam.near) continue;")
rep("semOrelhas: !!p.semOrelhas, decreto","semOrelhas: !!p.semOrelhas, solas: !!p.solas, decreto")
# [106] BRAÇOS EM X: o X também pelos braços (ombro → cotovelo)
a="    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);\n"
rep(a, a+"    // [106 revisão 2 · regra 77] o X também se faz pelos BRAÇOS (ombro → cotovelo): os cotovelos no MEIO do peito e os antebraços voltando para FORA\n    else if (cruza(bl.sh, bl.cot, br.sh, br.cot) || (bl.cot[0] - bl.sh[0] >= 45 && bl.mao[0] < bl.cot[0] - 20 && br.sh[0] - br.cot[0] >= 45 && br.mao[0] > br.cot[0] + 20)) res.caixas.push(`${k}: BRAÇOS EM X (os cotovelos no meio do peito)`);\n")
# [rev 2] a poça só pousa DEPOIS que a coluna desce até o chão (C.chega === false só durante a descida do plano 18; fora dele C.chega fica undefined e a regra vale inteira)
rep("    if (C.poca && !C.poca.visible) res.caixas.push('COLUNA de luz sem a poça no chão'); }", "    if (C.poca && !C.poca.visible && C.chega !== false) res.caixas.push('COLUNA de luz sem a poça no chão'); }")
rep("if (!C.poca.visible || q[2] >= 1 ||", "if ((!C.poca.visible && C.chega !== false) || q[2] >= 1 ||")
# [rev 2 · regras 109/174] a porta escura do quarto de Paulo mais para a esquerda: a aresta dela longe da cabeça dele em todos os planos do quarto
rep("new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 1.2, 1.1, -2.43, 0);", "new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 2.7, 1.1, -2.43, 0);")
# [rev 7] SÓ no plano 18 e SÓ peças ALONGADAS (altura/largura ≥ 1,6)
# [rev 6 · regras 13/28] o FEIXE que desce (peças 'p' alongadas marcadas userData.feixe, ATRÁS do cartão) é a "coluna de luz vinda de fora do quadro, atrás do personagem" da regra 28:
#   ele não entra na checagem de "luz sobre a cabeça" SÓ quando a peça está MAIS LONGE da câmera que o cartão de cada um do _foco (atrás do desenho: regra 13 cumprida); o disco (razão < 1,6) continua conferido para todas
rep("    if (!m.visible || m.material.opacity < 0.05) continue;\n    const [gx, gy, gz]", "    if (!m.visible || m.material.opacity < 0.05) continue;\n    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && _cena.startsWith('18 ') && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);\n    const [gx, gy, gz]")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }", "      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }")
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
