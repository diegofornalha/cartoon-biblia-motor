  if (TESTE) testeQuebra(TESTE, t);
  // [regra 198] todo efeito PRESO a um cartão vem DEPOIS do P_ (com a posição DESTE quadro): a coluna da bênção atrás de Jesus e a luz da cura atrás do doente
  if (_luzJ !== null && _luzJ > 0.001 && cards.jesus.m.visible) colunaJ('jesus', _luzJ);
  if (_cura && _cura.o > 0.001) luzCura(_cura.k, _cura.o);
  if (MOLDURA.visible) moldura(true);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
