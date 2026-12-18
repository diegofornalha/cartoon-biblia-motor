  // [108] os adereços próprios voltam ao estado de base em TODO quadro (render(t) puro no tempo: nada acumulado de quadros anteriores — regra 198)
  TEMP.visible = false; TIG.visible = false; PENA.visible = false; CHAMA2.visible = true; CHAMA2.scale.setScalar(1); BROTO2.scale.setScalar(1); PERG.visible = true; PERG.rotation.set(0, -Math.PI / 2, 0); PERG.position.set(ESCR.x - 0.12, ESCR_H + 0.004, ESCR.z - 0.2); pergaminho(1); RAIO.visible = false; _feixe = null; for (const tp in POOLS) POOLS[tp].forEach(m => { m.userData.feixe = false; m.material.color.set('#ffffff'); }); CIL_H.chega = undefined; CIL_H.G.children.forEach(m => { if (m.material.uniforms.desce) m.material.uniforms.desce.value = -99; if (m.material.uniforms.corB) m.material.uniforms.corB.value.set('#f2c060'); }); pedrasMurinho(t);
  _luzAtras = []; _ondas = []; _luzEmVolta = null; _vela = null; _murinho = null; _chuvaReg = []; _vencedor = null; _tigela = null; _escreve = null; _fechaRolo = null; _borda5 = []; _coisas = []; _levantaF = null;
  POOLS.p.forEach(m => { m.userData.luzDe = null; m.userData.ondaDe = null; });
  // [118] o broto: SECO antes do insert 11 e VERDE depois dele (a mesma escrivaninha nos planos de Paulo); o plano 11 anima o meio
  brotoVida(1);   /* [123] o broto do vasinho fica VERDE em todo o vídeo (não é o assunto aqui) */ _luzTodos = null; _brotoReg = null; _recebe = null; _raioAlvo = null; LAMPA2.visible = false; CHAMA2.visible = false;   // [123] SEM a lamparina da escrivaninha em todo o vídeo (fogo no quadro confunde com a luz de Deus)

  _pocaMede = false; PERG.scale.setScalar(1); { const mu = OBST.find(o => o.o === 'murinho'); if (mu) mu.m.visible = false; } PEDRAS_M.forEach(p => p.visible = false);   // [rev 1] o murinho (pilar solto no horizonte do 07) fora desta história
  if (_arvV) _arvV.forEach(m => m.visible = true);   // [rev 2] as árvores do vale voltam (o 16 esconde as que a borda cortaria)
  if (_rochV) _rochV.forEach(m => m.visible = true);
  POCA_H.scale.set(1.15, 0.75, 1);   // [rev 2] a escala de base da poça (o 17 a estreita)
  // [128] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  PAO12.m.visible = false; _luzMente = null; _galera4 = false; _anda = null; _duvida = null; _paoReg = null; _oferta = null;
  // [133] os adereços e marcas próprios voltam ao estado de base em TODO quadro (regra 198)
  TABUAS.visible = false; PEDRA_T.visible = false; BOLSA.m.visible = false; TIG.userData.boca.material = BOCA_VAZIA; TIG.scale.setScalar(1); TIG.children[0].material.color.set(COR_TIG0); POOLS.p.forEach(m => { m.userData.tabuas = false; });
  _tabChave = null; _tabuas = null; _agua = null; _contra133 = null; _bolsaReg = null;
