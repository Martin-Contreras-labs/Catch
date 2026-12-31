// Tabla de tipos. Cada fila es el tipo que ataca; cada letra, el que recibe, en el mismo orden de las filas.
// 2 = el doble, m = la mitad, 0 = nada, . = normal. Vale desde la 6.ª generación, que agregó el tipo Hada.
const EFICACIA = {
  Normal: '.....m.0m.........',
  Lucha: '2.mm.2m02....m2.2m',
  Volador: '.2...m2.m..m2.....',
  Veneno: '...mmm.m0...2....2',
  Tierra: '..02.2m.22.2m.....',
  Roca: '.m2.m.2.m2....2...',
  Bicho: '.mmm...mmm..22..2m',
  Fantasma: '0......2.....2..m.',
  Acero: '.....2..mmmm..2..2',
  Fuego: '.....m2.2mm.2.2m..',
  Agua: '....22...2m.m..m..',
  Eléctrico: '..2.0.....2mm..m..',
  Planta: '..mm22m.mm2.m..m..',
  Psíquico: '.2.2....m....m..0.',
  Hielo: '..2.2...mmm.2.m2..',
  Dragón: '........m......2.0',
  Siniestro: '.m.....2.....2..mm',
  Hada: '.2.m....mm.....22.',
};

function crearTipos({ $, C, IC, P, tk, pad, norm, card }) {
  const T = Object.keys(EFICACIA), VALOR = { 2: 2, m: .5, 0: 0, '.': 1 };
  const dano = (a, d) => VALOR[EFICACIA[a][T.indexOf(d)]];
  const total = (a, ds) => ds.reduce((x, d) => x * dano(a, d), 1);
  const TXT = { 4: '×4', 2: '×2', 1: '×1', .5: '×½', .25: '×¼', 0: '×0' };
  const icono = t => `<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">${IC[t]}</svg>`;
  const ficha = (t, x = '') => `<button class="tp ${x}" data-t="${t}" style="--c:${C[t]}">${icono(t)}<span>${t}</span></button>`;
  const lista = ts => ts.length < 2 ? ts.join('') : ts.slice(0, -1).join(', ') + ' y ' + ts.at(-1);

  let modo = 'def', sel = [], poke = 0, celda = null;

  function elegir(t) {
    poke = 0; celda = null;
    if (sel.includes(t)) sel = sel.filter(x => x !== t);
    else sel = modo === 'atk' ? [t] : [...sel, t].slice(-2);
    render();
  }

  function resultado() {
    if (!sel.length) return `<p class="hint">${modo === 'def' ? 'Elige uno o dos tipos, o busca un Pokémon, para ver qué le hace más daño.' : 'Elige el tipo de tu ataque para ver contra quién conviene.'}</p>`;
    const grupos = {};
    T.forEach(t => { const v = modo === 'def' ? total(t, sel) : dano(sel[0], t); (grupos[v] ??= []).push(t); });
    const nombre = modo === 'def'
      ? { 4: 'Muy débil a', 2: 'Débil a', .5: 'Resiste', .25: 'Resiste mucho', 0: 'No le afecta' }
      : { 2: 'Hace el doble a', .5: 'Hace la mitad a', 0: 'No le hace nada a' };
    const quien = poke ? P[poke - 1] : 0;
    return (quien ? `<button class="row" id="tq">${tk(quien)}<div><b>${pad(quien.n)} ${quien.name}</b><small>${lista(sel)}</small></div><em>Ver ficha</em></button>` : `<h3>${modo === 'def' ? 'Contra ' + lista(sel) : 'Ataque de tipo ' + sel[0]}</h3>`)
      + [4, 2, .5, .25, 0].filter(v => grupos[v]).map(v => `<div class="tg"><h4><b class="v v${v * 100}">${TXT[v]}</b>${nombre[v]}</h4><div class="tl">${grupos[v].map(t => ficha(t)).join('')}</div></div>`).join('')
      + (grupos[1] ? `<p class="hint">Daño normal: ${lista(grupos[1])}.</p>` : '')
      + (modo === 'def' ? '<p class="hint">No considera habilidades, que a veces cambian el resultado.</p>' : '');
  }

  function matriz() {
    const fila = t => modo === 'atk' && sel.includes(t), col = t => modo === 'def' && sel.includes(t);
    const cab = (t, clase, sc) => `<th scope="${sc}" class="${clase}"><button data-t="${t}" style="--c:${C[t]}" aria-label="${t}, ${sc === 'row' ? 'ataca' : 'recibe'}">${icono(t)}</button></th>`;
    return `<table class="${sel.length ? 'hay' : ''}"><thead><tr><td class="eq"><span>Recibe →</span><span>Ataca ↓</span></td>${T.map(t => cab(t, col(t) ? 'on' : '', 'col')).join('')}</tr></thead><tbody>${T.map(a => `<tr>${cab(a, fila(a) ? 'on' : '', 'row')}${T.map(d => {
      const v = dano(a, d), on = fila(a) || col(d), yo = celda && celda[0] === a && celda[1] === d;
      return `<td class="v${v * 100} ${on ? 'on' : ''} ${yo ? 'yo' : ''}" data-a="${a}" data-d="${d}">${v === 1 ? '' : TXT[v].slice(1)}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table>`;
  }

  const FRASE = { 2: 'hace el doble de daño', 1: 'hace daño normal', .5: 'hace la mitad del daño', 0: 'no hace nada' };
  const leer = () => { $('tf').innerHTML = celda ? `<b>${celda[0]}</b> contra <b>${celda[1]}</b>: ${FRASE[dano(...celda)]} (${TXT[dano(...celda)]})` : 'Desliza la tabla y toca un cuadro para leerlo. Toca un ícono para elegir ese tipo.'; };

  function render() {
    for (const [id, m] of [['td', 'def'], ['ta', 'atk']]) { $(id).className = modo === m ? 'a' : ''; $(id).setAttribute('aria-pressed', modo === m); }
    $('tb').hidden = modo !== 'def';
    $('te').innerHTML = T.map(t => ficha(t, sel.includes(t) ? 'on' : '').replace('<button', `<button aria-pressed="${sel.includes(t)}"`)).join('');
    $('te').classList.toggle('hay', sel.length > 0);
    $('tr2').innerHTML = resultado();
    const c = $('tm'), x = c.scrollLeft, y = c.scrollTop;
    c.innerHTML = matriz(); c.scrollLeft = x; c.scrollTop = y;
    leer();
  }

  function abrir(n) { const p = P[n - 1]; modo = 'def'; sel = [...p.t]; poke = n; celda = null; $('tb').value = ''; buscar(); }

  const ver = () => $('tr2').scrollIntoView({ block: 'start' });

  function buscar() {
    const q = norm($('tb').value.trim());
    $('ts').innerHTML = !q ? '' : P.filter(p => /^\d+$/.test(q) ? p.n === +q : norm(p.name).includes(q)).slice(0, 5)
      .map(p => `<button class="row" data-n="${p.n}">${tk(p)}<div><b>${pad(p.n)} ${p.name}</b><small>${lista(p.t)}</small></div></button>`).join('') || '<p class="hint">No hay ninguno con ese nombre.</p>';
  }

  const cambiar = m => { if (modo === m) return; modo = m; poke = 0; celda = null; if (m === 'atk') sel = sel.slice(0, 1); $('tb').value = ''; buscar(); render(); };
  $('td').onclick = () => cambiar('def');
  $('ta').onclick = () => cambiar('atk');
  $('tb').oninput = buscar;
  $('ts').onclick = e => { const b = e.target.closest('.row'); if (b) { document.activeElement?.blur(); abrir(+b.dataset.n); render(); ver(); } };
  $('te').onclick = e => { const b = e.target.closest('.tp'); if (b) { elegir(b.dataset.t); $('te').querySelector(`[data-t="${b.dataset.t}"]`).focus({ preventScroll: true }); } };
  $('tr2').onclick = e => {
    if (e.target.closest('#tq')) return card(poke);
    const b = e.target.closest('.tp');
    if (b) { poke = 0; celda = null; sel = [b.dataset.t]; render(); $('te').scrollIntoView({ block: 'center' }); }
  };
  $('tm').onclick = e => {
    const b = e.target.closest('button'), c = e.target.closest('td[data-a]');
    if (b) {
      const m = b.parentNode.scope === 'row' ? 'atk' : 'def';
      if (m !== modo) { modo = m; sel = []; }
      elegir(b.dataset.t);
    } else if (c) {
      celda = [c.dataset.a, c.dataset.d];
      $('tm').querySelector('.yo')?.classList.remove('yo'); c.classList.add('yo'); leer();
    }
  };
  return { render, abrir, ver };
}
