# monta historias/118-romanos11/main.js: a cópia da 108-romanos8-35 APROVADA (as partes dela, com as trocas [118]) sobre o main.js APROVADO da 104 (congelado em partes/base104.js)
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'base104.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(23,''),(443,'PEDRA14.visible = false;'),(444,'// ═════════ [104] LUGARES'),(671,'// ——— [104] ELENCO'),(694,''),(957,'const CITA'),(969,'];'),(1599,'// palavras-chave'),(1601,'// instantes de AÇÃO'),(1604,'const inicioPlano'),(1741,'// ═════════ [104] posições'),(1822,''),(1823,'function render'),(1852,'  // [104] os adereços'),(1858,'  let L;'),(1870,'  const FALA_L'),(2214,'  }'),(2215,'  if (MOLDURA.visible)'),(2334,'  auditoria099(res, vis); auditoria104'),(2358,'// ═════════ [099] AUDIT'),(2411,'// ═════════ [104] AUDIT'),(2493,'// casos que'),(2570,'}'),(2571,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco.js')
o+=L(694,956)
o+=["const CITA = [",
"  [0.00, 0.20, ['paulo']],                    // \"Paulo tá ali\"",
"  [1.24, 1.76, ['paulo']],                    // \"apóstolo\"",
"  [7.78, 8.22, ['vizinha', 'fiel', 'moco']],  // \"pros gentios\"",
"  [13.76, 14.22, ['povo1', 'povo2']],         // \"meu povo\"",
"  [15.78, 15.90, ['paulo']],                  // \"ele solta\"",
"  [18.76, 19.10, ['povo1', 'povo2']],         // \"deles\"",
"  [25.02, 25.10, ['paulo']],                  // \"ele não deixa\"",
"  [26.56, 26.90, ['vizinha', 'fiel', 'moco']],  // \"vocês antes\"",
"  [32.94, 33.18, ['povo1', 'povo2']],         // \"eles tão\"",
"  [35.88, 36.20, ['vizinha', 'fiel', 'moco']],  // \"vocês\"",
"  [39.02, 39.14, ['paulo']],                  // \"ele crava\"",
"  [44.92, 45.10, ['paulo']],                  // \"Paulo fecha\"",
"  [46.48, 47.00, ['fiel', 'povo1', 'moco']],  // \"todo mundo\" (os 5 inteiros pelo _grupo; os três da frente no _foco)",
"  [51.10, 51.64, ['fiel', 'povo1', 'moco']],  // \"todo mundo\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// instantes de AÇÃO (a mão no peito, o olhar, viram o rosto, a palma, o sorriso, o ciúme, a luz, o aceno, o não, a luz da reconciliação, o passo, a luz do broto, o broto,",
"//   o não da cabeça, a cabeça baixa, o feixe, a concha, o rosto erguido, a tempestade, o rolo, a nuvem, a luz de todos, a cabeça humilde)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.22, 5.8, 7.36, 9.4, 11.36, 13.22, 14.5, 17.25, 18.3, 19.42, 21.1, 21.6, 22.85, 23.06, 25.1, 27.7, 28.85, 29.2, 29.85, 30.0, 33.36, 36.55, 36.86, 37.55, 37.44, 39.2, 40.15, 42.74, 44.72, 45.08, 45.27, 46.9, 49.2, 50.32, 52.6];",
"const CORTES = [0, 2.70, 5.10, 7.06, 9.00, 11.90, 14.40, 15.70, 18.00, 19.12, 21.00, 22.70, 24.60, 26.50, 28.75, 32.45, 34.70, 36.45, 38.65, 40.85, 44.25, 45.94];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=L(1858,1869)
o+=P('p_render.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=['']; o+=P('p_teste.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 54.86;   // áudio (54,06) + respiro de 0,8 s do render.sh")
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
# [118] SÓ nos planos do feixe (FEIXE_CENAS: 15 e 18) — [108 rev 7] SÓ no plano 18 e SÓ peças ALONGADAS (altura/largura ≥ 1,6)
# [rev 6 · regras 13/28] o FEIXE que desce (peças 'p' alongadas marcadas userData.feixe, ATRÁS do cartão) é a "coluna de luz vinda de fora do quadro, atrás do personagem" da regra 28:
#   ele não entra na checagem de "luz sobre a cabeça" SÓ quando a peça está MAIS LONGE da câmera que o cartão de cada um do _foco (atrás do desenho: regra 13 cumprida); o disco (razão < 1,6) continua conferido para todas
rep("    if (!m.visible || m.material.opacity < 0.05) continue;\n    const [gx, gy, gz]", "    if (!m.visible || m.material.opacity < 0.05) continue;\n    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && FEIXE_CENAS.some(c => _cena.startsWith(c)) && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);\n    const [gx, gy, gz]")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }", "      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }")
# [118 · revisão 1 · regra 109] a porta escura da rua de Roma (PORTA_J) 1 m mais para a DIREITA: em 04/10/14/17/22 ela subia acima do turbante do moço com vão de só 2,2–2,8%
#   (a auditoria mede a cabeça sem a aba do turbante); afastada, ela sai do quadro ou fica longe da cabeça dele
rep("const PORTA_J = [AX + 2.1, -0.88];", "const PORTA_J = [AX + 3.1, -0.88];   // [118 rev 1] 1 m mais à direita (regra 109: longe do turbante do moço)")
# [118] a poça "depois de chegar" no tempo de CADA feixe (era 36,2 fixo, o tempo do plano 18 da 108)
rep("if (F.kd >= 0.999 && !POCA_H.visible && _t > 36.2)", "if (F.kd >= 0.999 && !POCA_H.visible && _t > (F.tPoca ?? 36.2))")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
