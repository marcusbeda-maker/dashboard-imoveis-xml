/* Dashboard de imóveis em vidro. Os imóveis vêm de dados.js, feito por gerar.py a partir do feed do site. */
(() => {
  'use strict';
  const D = window.DADOS, TODOS = D.itens, $ = s => document.querySelector(s), raiz = document.documentElement;
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  /* ---------- volta ao Artifacts e ao Manual: só para quem chega por lá; o navegador diz de onde veio, e fica lembrado no aparelho.
     O endereço da página não muda, então um link mandado a cliente nunca leva isto. Os dois destinos pedem senha. ---------- */
  const CASA = 'https://artifacts.marcusbedaimoveis.com', VOLTA = [['Manual', CASA + '/', 'livro'], ['Artifacts', CASA + '/artefatos/', 'grade']];
  let deCasa = /^https:\/\/artifacts\.marcusbeda(imoveis|corretor)\.com\//.test(document.referrer);
  try { if (deCasa) localStorage.setItem('dashboard-volta', '1'); else deCasa = localStorage.getItem('dashboard-volta') === '1'; } catch { /* sem guardar: vale só nesta visita */ }
  if (deCasa) {
    window.MENU_VIDRO?.itens.unshift(['Voltar', VOLTA]);
    $('#volta').innerHTML = VOLTA.map(([n, u]) => `<a class="bt vidro" href="${u}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 6l-6 6 6 6"/></svg>${n}</a>`).join(''); $('#volta').hidden = false;
  }
  const norma = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const reais = n => 'R$ ' + n.toLocaleString('pt-BR'), plural = (n, um, mais) => `${n} ${n === 1 ? um : mais}`;
  const svg = (d, c = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${c}><path d="${d}"/></svg>`;
  const I = {copia: 'M9 8.500h9.500V20H9zM6 15.500H5V4h9.500v1.500', fora: 'M9 6h9v9M18 6 7 17', zap: 'M4.500 19.500l1.200-3.700A8 8 0 1 1 9 18.600zM9 9.200c0 3 2.800 5.800 5.800 5.800l1.100-1.600-2-1.100-.9.800c-.9-.4-1.700-1.200-2.100-2.100l.8-.9-1.100-2z', x: 'M6 6l12 12M18 6 6 18', ant: 'M14.500 6l-6 6 6 6', pro: 'M9.500 6l6 6-6 6', video: 'M4 6.500h16v11H4zM10.500 9.500l4 2.500-4 2.500z'};

  for (const i of TODOS) {
    i.nome = `${i.t} em ${i.b}`;
    i.selo = i.p <= 500000 ? 'Oportunidade' : i.p >= 1200000 ? 'Alto padrão' : '';
    i.area = i.a || i.l;
    i.zap = `https://wa.me/${D.fone}?text=` + encodeURIComponent(`Tenho interesse no imóvel ${i.c}: ${i.u}`);
    i.medidas = [[i.q, 'quarto', 'quartos'], [i.s, 'suíte', 'suítes'], [i.w, 'banheiro', 'banheiros'], [i.g, 'vaga', 'vagas']].filter(m => m[0]);
    i.busca = norma([i.id, i.c, i.t, i.b, i.ci, i.e, i.cep, reais(i.p), i.p, i.x.join(' '), i.h || ''].join(' '));
  }
  const FOTO = (i, n) => D.base + i.f[n];
  const dadosDe = (i, curto) => i.medidas.map(([n, um, mais]) => `<span><b>${n}</b> ${curto && um === 'banheiro' ? 'banh.' : n === 1 ? um : mais}</span>`).join('') + (i.area ? `<span><b>${i.area.toLocaleString('pt-BR')}</b> m²</span>` : '');
  const seloDe = i => i.selo ? `<span class="selo" data-s="${i.selo}">${i.selo}</span>` : '';
  const cep = c => c.replace(/^(\d{5})(\d{3})$/, '$1-$2');

  /* o mesmo texto de sempre, com o código limpo */
  const resposta = i => `Tenho uma opção que encaixa no que você procura:\n\n${i.nome}\n${reais(i.p)}\n${[i.ci, ...i.medidas.map(([n, um, mais]) => plural(n, um, mais)), i.area ? i.area + ' m²' : ''].filter(Boolean).join(' · ')}\nCódigo: ${i.c}\n\nFotos e detalhes:\n${i.u}\n\nSe fizer sentido, me fala que eu te passo as condições e vejo visita/simulação.`;
  async function copia(i, botao) {
    const s = botao.querySelector('span'), antes = s.dataset.t ||= s.textContent;
    try { await navigator.clipboard.writeText(resposta(i)); s.textContent = botao.closest('.acoes') ? 'Copiada' : 'Resposta copiada'; }
    catch { abre(i); const a = document.createElement('textarea'); a.readOnly = true; a.value = resposta(i); a.setAttribute('aria-label', 'Resposta pronta, para copiar'); $('.f-acoes textarea')?.remove(); $('.f-acoes').prepend(a); a.select(); return; }
    setTimeout(() => { s.textContent = antes; }, 1600);
  }

  /* ---------- cartões ---------- */
  const cartoes = $('#cartoes'), PRIMEIROS = new Set([...TODOS].sort((a, b) => b.p - a.p).slice(0, 4));
  cartoes.innerHTML = TODOS.map((i, n) => `<article class="cartao" data-n="${n}">
<button type="button" class="foto" aria-label="Abrir a ficha: ${esc(i.nome)}, ${reais(i.p)}, código ${esc(i.c)}">${i.f.length ? `<img src="${esc(FOTO(i, 0))}" alt="" loading="${PRIMEIROS.has(i) ? 'eager' : 'lazy'}" decoding="async">` : ''}</button>
${i.f.length > 1 ? `<div class="pontos">${i.f.slice(0, 5).map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}${seloDe(i)}
<div class="pe vidro"><div class="tipo"><span>${esc(i.t)}</span><span>${esc(i.c)}</span></div><h3>${esc(i.b)}</h3><div class="preco">${reais(i.p)}</div><p class="rua">${esc(i.e)}, CEP ${esc(cep(i.cep))}</p><div class="dados"><span>${esc(i.ci)}</span>${dadosDe(i, 1)}</div><p class="resumo">${esc(corta(i.x.join(' '), 220))}</p>
<div class="acoes"><button type="button" class="bt" data-copia aria-label="Copiar resposta pronta do ${esc(i.c)}">${svg(I.copia)}<span>Copiar</span></button><a class="bt" href="${esc(i.u)}" target="_blank" rel="noopener" aria-label="Ver imóvel ${esc(i.c)} no site">${svg(I.fora)}<span>Ver</span></a><a class="bt zap" href="${esc(i.zap)}" target="_blank" rel="noopener" aria-label="WhatsApp sobre o imóvel ${esc(i.c)}">${svg(I.zap)}<span>WhatsApp</span></a></div></div></article>`).join('');
  function corta(s, n) { return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…'; }
  const CARTAS = [...cartoes.children];
  /* foto que não abre dá lugar à próxima */
  document.addEventListener('error', e => {
    const img = e.target; if (img.tagName !== 'IMG') return;
    const c = img.closest('.cartao'); if (!c) { if (img.closest('.tira')) img.parentNode.remove(); return; }
    const i = TODOS[c.dataset.n], k = +(img.dataset.k || 0) + 1; if (k < i.f.length) { img.dataset.k = k; img.src = FOTO(i, k); } else img.remove();
  }, true);
  cartoes.addEventListener('click', e => {
    const c = e.target.closest('.cartao'); if (!c) return; const i = TODOS[c.dataset.n], b = e.target.closest('button');
    if (b?.hasAttribute('data-copia')) copia(i, b); else if (b) abre(i);
  });
  /* passar o mouse de um lado ao outro folheia as fotos */
  if (fino) {
    const poe = (c, k) => { const i = TODOS[c.dataset.n], img = c.querySelector('.foto img'); if (!img || c.k === k) return; c.k = k; img.src = FOTO(i, k); c.querySelectorAll('.pontos i').forEach((p, j) => p.classList.toggle('on', j === k)); };
    cartoes.addEventListener('pointerover', e => { const c = e.target.closest('.cartao'); if (c && !c.pre) { c.pre = 1; TODOS[c.dataset.n].f.slice(1, 5).forEach((_, k) => { new Image().src = FOTO(TODOS[c.dataset.n], k + 1); }); } });
    cartoes.addEventListener('pointermove', e => { const f = e.target.closest('.foto'); if (!f) return; const c = f.parentNode, r = f.getBoundingClientRect(), n = Math.min(5, TODOS[c.dataset.n].f.length); poe(c, Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left) / r.width * n)))); });
    cartoes.addEventListener('pointerout', e => { const c = e.target.closest('.cartao'); if (c && !c.contains(e.relatedTarget) && c.k) poe(c, 0); });
  }

  /* ---------- filtros ---------- */
  const campo = {q: $('#q'), tipo: $('#tipo'), bairro: $('#bairro'), cidade: $('#cidade'), valor: $('#valor'), ordem: $('#ordem')};
  const E = {q: '', tipo: '', bairro: '', cidade: '', valor: 0, ordem: 'maior', selo: '', ver: 'cartoes'};
  const unicos = k => [...new Set(TODOS.map(i => i[k]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  for (const [k, c] of [['t', 'tipo'], ['b', 'bairro'], ['ci', 'cidade']]) for (const v of unicos(k)) campo[c].add(new Option(v, v));
  const MENU = {'Todos os imóveis': {}, 'Casas': {tipo: 'Casa'}, 'Em condomínio': {tipo: 'Casa em Condomínio'}, 'Sobrados': {tipo: 'Sobrado'}, 'Apartamentos': {tipo: 'Apartamento'}, 'Lotes': {tipo: 'Lote'}, 'Até 350 mil': {valor: 350000}, 'Até 500 mil': {valor: 500000}, 'Até 750 mil': {valor: 750000}, 'Novo Mundo': {q: 'jardim novo mundo'}, 'Recanto': {q: 'recanto das minas gerais'}, 'Oportunidades': {selo: 'Oportunidade'}, 'Alto padrão': {selo: 'Alto padrão'}};
  const VAZIO = {q: '', tipo: '', bairro: '', cidade: '', valor: 0, selo: ''};
  let visiveis = TODOS;
  function aplica(rola) {
    const frase = norma(E.q.trim()), passa = i => (!E.tipo || i.t === E.tipo) && (!E.bairro || i.b === E.bairro) && (!E.cidade || i.ci === E.cidade) && (!E.valor || i.p <= E.valor) && (!E.selo || i.selo === E.selo);
    const cod = /^\d+i$/.test(frase);
    let fica = TODOS.filter(i => cod ? i.c === frase : i.busca.includes(frase));
    if (!fica.length && frase) { const ps = frase.split(/\s+/); fica = TODOS.filter(i => ps.every(p => i.busca.includes(p))); }
    fica = fica.filter(passa);
    const ord = {menor: (a, b) => a.p - b.p, maior: (a, b) => b.p - a.p, area: (a, b) => b.area - a.area}[E.ordem];
    visiveis = ord ? [...fica].sort(ord) : fica;
    const dentro = new Set(visiveis);
    CARTAS.forEach((c, n) => { c.hidden = !dentro.has(TODOS[n]); });
    (ord ? visiveis.map(i => CARTAS[TODOS.indexOf(i)]) : CARTAS).forEach(c => cartoes.append(c));
    for (const k in campo) if (k === 'valor') { if (document.activeElement !== campo.valor) campo.valor.value = E.valor ? reais(E.valor) : ''; } else if (campo[k].value !== E[k]) campo[k].value = E[k];
    $('#conta').textContent = plural(visiveis.length, 'imóvel encontrado', 'imóveis encontrados');
    $('#vazio').hidden = !!visiveis.length;
    const ligados = ['tipo', 'bairro', 'cidade', 'valor', 'selo'].filter(k => E[k]).length; $('#quantos').hidden = !ligados; $('#quantos').textContent = ligados;
    for (const b of $('#atalhos').children) b.setAttribute('aria-pressed', String(b.dataset.max ? E.valor === +b.dataset.max : b.dataset.term ? frase === norma(b.dataset.term) : b.dataset.selo ? E.selo === b.dataset.selo : false));
    $('.limpar').removeAttribute('aria-pressed');
    cartoes.dataset.ver = E.ver; document.querySelectorAll('[data-ver]').forEach(b => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', String(b.dataset.ver === E.ver)));
    marcaMenu();
    if (rola) { const y = $('#imoveis').getBoundingClientRect().top; if (y > 120 || y < -60) scrollTo({top: scrollY + y - 84, behavior: calmo ? 'auto' : 'smooth'}); }
  }
  /* o realce do menu acompanha os filtros, venham de onde vierem */
  function marcaMenu() {
    const lista = document.getElementById('menu-vidro')?.shadowRoot?.querySelector('nav'); if (!lista) return;
    const igual = f => Object.keys(VAZIO).every(k => (k === 'q' ? norma(E.q.trim()) : E[k]) === (k === 'q' ? norma(f.q || '') : f[k] ?? VAZIO[k]));
    let alvo = null;
    for (const b of lista.querySelectorAll('.item')) { const f = MENU[b.textContent]; if (f && igual(f)) { alvo = b; b.setAttribute('aria-current', 'page'); } else b.removeAttribute('aria-current'); }
    const gota = lista.querySelector('.gota'); gota.toggleAttribute('data-vista', !!alvo); if (alvo) gota.style.transform = `translateY(${alvo.offsetTop}px)`;
  }
  window.escolheMenu = n => { if (n === 'Enviar pelo código') return vaiEnviar(); Object.assign(E, VAZIO, MENU[n]); aplica(true); };
  const numero = s => +s.replace(/\D/g, '') || 0;
  for (const k in campo) campo[k].addEventListener('input', () => { E[k] = k === 'valor' ? numero(campo[k].value) : campo[k].value; aplica(k !== 'ordem'); });
  campo.valor.addEventListener('blur', () => aplica());
  $('#barra').addEventListener('submit', e => { e.preventDefault(); document.activeElement.blur(); filtros(false); aplica(true); });
  const filtros = v => { $('#filtros').toggleAttribute('data-aberto', v); $('#abre').setAttribute('aria-expanded', String(v)); };
  $('#abre').addEventListener('click', () => filtros(!$('#filtros').hasAttribute('data-aberto')));
  document.addEventListener('pointerdown', e => { if (!e.target.closest?.('#barra')) filtros(false); });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-max],[data-term],[data-selo],[data-clear],button[data-ver]'); if (!b) return;
    if (b.dataset.ver) { E.ver = b.dataset.ver; return aplica(); }
    if (b.dataset.clear) Object.assign(E, VAZIO); else if (b.dataset.max) E.valor = E.valor === +b.dataset.max ? 0 : +b.dataset.max;
    else if (b.dataset.term) E.q = norma(E.q) === norma(b.dataset.term) ? '' : b.dataset.term; else E.selo = E.selo === b.dataset.selo ? '' : b.dataset.selo;
    aplica();
  });

  /* ---------- enviar pelo código: abre o WhatsApp com a mensagem pronta; quem envia é a pessoa ---------- */
  const codigos = $('#codigos'), manda = $('#manda'), achados = $('#achados'), MAX = 10;
  const resumo = i => `${i.nome}\nCódigo: ${i.c}\n${reais(i.p)}\n${[i.ci, ...i.medidas.map(([n, um, mais]) => plural(n, um, mais)), i.area ? i.area.toLocaleString('pt-BR') + ' m²' : ''].filter(Boolean).join(' · ')}\n${i.u}`;
  function leCodigos() {
    const pedidos = [...new Set((codigos.value.toLowerCase().match(/\d+/g) || []).map(n => String(+n)))], ok = [], nao = [];
    for (const n of pedidos) { const i = TODOS.find(x => x.c === n + 'i' || x.c === n || x.id === n); i ? ok.includes(i) || ok.push(i) : nao.push(n.length < 4 ? n + 'i' : n); }
    const vao = ok.slice(0, MAX);
    achados.innerHTML = vao.map(i => `<li><b>${esc(i.c)}</b> ${esc(i.nome)}, ${reais(i.p).replace(' ', '\u00a0')}</li>`).join('') + (nao.length ? `<li class="nao">Não achei ${esc(nao.join(', '))}. Confira o código no cartão do imóvel.</li>` : '') + (ok.length > MAX ? `<li class="nao">Vão os ${MAX} primeiros. Envie os outros depois.</li>` : '');
    if (vao.length) manda.href = `https://wa.me/${D.fone}?text=` + encodeURIComponent((vao.length === 1 ? 'Olá! Este é o imóvel que escolhi no site:' : 'Olá! Estes são os imóveis que escolhi no site:') + '\n\n' + vao.map(resumo).join('\n\n')); else manda.removeAttribute('href');
    manda.setAttribute('aria-disabled', String(!vao.length)); manda.lastElementChild.textContent = vao.length > 1 ? `Enviar ${vao.length}` : 'Enviar';
    return vao.length;
  }
  const faltou = () => { if (!achados.children.length) achados.innerHTML = '<li class="nao">Digite o código do imóvel, como 25i.</li>'; codigos.focus(); };
  codigos.addEventListener('input', leCodigos); leCodigos();
  manda.addEventListener('click', e => { if (!leCodigos()) { e.preventDefault(); faltou(); } });
  $('#envia').addEventListener('submit', e => { e.preventDefault(); leCodigos() ? manda.click() : faltou(); });
  function vaiEnviar() { codigos.focus({preventScroll: true}); scrollTo({top: scrollY + $('#envia').getBoundingClientRect().top - 96, behavior: calmo ? 'auto' : 'smooth'}); marcaMenu(); }

  /* ---------- cena: a foto de fundo ---------- */
  const nitida = $('.nitida'), fosca = $('.fosca').getContext('2d'), cena = $('#cena');
  let vez = 0;
  function pinta(i, n = 0) {
    if (!i?.f.length) return; const eu = ++vez, img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = FOTO(i, n);
    img.onload = () => {
      if (eu !== vez) return;
      const empe = img.naturalHeight > img.naturalWidth * .95 && innerWidth > innerHeight; img.classList.toggle('empe', empe); cena.toggleAttribute('data-empe', empe);
      const velhas = [...nitida.children]; nitida.append(img); void img.offsetWidth; img.classList.add('on'); setTimeout(() => velhas.forEach(v => v.remove()), 950); if (empe) velhas.forEach(v => v.classList.remove('on'));
      const k = Math.max(48 / img.naturalWidth, 30 / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k; fosca.drawImage(img, (48 - w) / 2, (30 - h) / 2, w, h);
    };
  }
  let quadro = 0;
  const rola = () => { quadro = 0; raiz.style.setProperty('--p', Math.min(1, scrollY / (innerHeight * .55)).toFixed(3)); };
  addEventListener('scroll', () => { quadro ||= requestAnimationFrame(rola); }, {passive: true}); rola();

  /* ---------- destaque: os mais caros com foto boa, do maior para o menor preço; gerar.py escolhe a cada atualização ---------- */
  const DESTAQUE = (D.destaque || []).map(([c, n]) => { const i = TODOS.find(x => x.c === c && x.f[n]); if (i) i.capa = n; return i; }).filter(Boolean);
  for (const i of [...TODOS].sort((a, b) => b.p - a.p)) { if (DESTAQUE.length >= 4) break; if (i.f.length && !DESTAQUE.includes(i)) DESTAQUE.push(i); }
  let d = 0, gira = 0, parou = calmo;
  const para = () => { clearInterval(gira); gira = 0; };
  const liga = () => { if (!parou && !gira && !aberta) gira = setInterval(() => { if (!document.hidden && scrollY < innerHeight * .5) destaca((d + 1) % DESTAQUE.length); }, 6000); };
  $('#fila').innerHTML = DESTAQUE.map((i, n) => `<button type="button" data-d="${n}" aria-label="Destaque: ${esc(i.nome)}"><img src="${esc(FOTO(i, i.capa || 0))}" alt=""></button>`).join('');
  function destaca(n, parado) {
    d = n; const i = DESTAQUE[n];
    [...$('#fila').children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === n)));
    $('#placa').innerHTML = `<div class="linha">${seloDe(i)}<span class="cod">${esc(i.ci)}, código ${esc(i.c)}</span></div><h2>${esc(i.nome)}</h2><div class="preco">${reais(i.p)}</div><div class="dados">${dadosDe(i)}</div><div class="linha"><button type="button" class="bt ouro" data-abre>Ver a ficha</button><a class="bt zap" href="${esc(i.zap)}" target="_blank" rel="noopener">${svg(I.zap)}WhatsApp</a></div>`;
    if (!aberta) pinta(i, i.capa);
    if (parado) { parou = true; para(); }
  }
  $('#fila').addEventListener('click', e => { const b = e.target.closest('button'); if (b) destaca(+b.dataset.d, true); });
  $('#placa').addEventListener('click', e => { if (e.target.closest('[data-abre]')) abre(DESTAQUE[d]); });
  /* o mouse em cima segura a foto; rolar a tela com o dedo não */
  $('#palco').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') para(); });
  $('#palco').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') liga(); });

  /* ---------- ficha ---------- */
  const ficha = $('#ficha'), cinema = $('#cinema');
  let aberta = null, voltaFoco = null, empurrei = false;
  const ehItem = s => s.length < 62 && !/[.!:]$/.test(s) || /;$/.test(s);
  function texto(x) {
    let s = '', ul = false;
    for (const l of x) { const it = ehItem(l); if (it !== ul) { s += it ? '<ul>' : '</ul>'; ul = it; } const t = esc(l.replace(/;$/, '')); s += it ? `<li>${t[0].toUpperCase() + t.slice(1)}</li>` : `<p>${t}</p>`; }
    return s + (ul ? '</ul>' : '');
  }
  const codHash = () => (location.hash.match(/^#imovel-([\w-]+)$/) || [])[1];
  function abre(i) { if (codHash() === i.c) return mostra(i); if (!aberta) empurrei = true; try { aberta ? location.replace('#imovel-' + i.c) : location.hash = 'imovel-' + i.c; } catch { /* sem endereço */ } mostra(i); }
  function fecha() { if (empurrei && codHash()) { empurrei = false; history.back(); } else if (codHash()) { try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = ''; } } some(); }
  addEventListener('hashchange', () => { const c = codHash(), i = c && TODOS.find(x => x.c === c); i ? mostra(i) : some(); });
  function some() {
    if (!aberta) return; CARTAS[TODOS.indexOf(aberta)].removeAttribute('data-aberto'); aberta = null; ficha.hidden = true; ficha.innerHTML = ''; document.body.classList.remove('com-ficha'); $('#tudo').inert = $('#barra').inert = false; pinta(DESTAQUE[d], DESTAQUE[d].capa); voltaFoco?.focus?.({preventScroll: true});
  }
  const vizinho = (i, p) => { const l = visiveis.includes(i) ? visiveis : TODOS; return l[(l.indexOf(i) + p + l.length) % l.length]; };
  function mostra(i) {
    if (aberta === i) return; if (!aberta) voltaFoco = document.activeElement; else CARTAS[TODOS.indexOf(aberta)].removeAttribute('data-aberto');
    aberta = i; parou = true; para(); CARTAS[TODOS.indexOf(i)].setAttribute('data-aberto', '');
    const mais = i.n - i.f.length;
    ficha.innerHTML = `<div class="f-topo"><span class="cod">Código ${esc(i.c)}</span><button type="button" class="ico" data-viz="-1" aria-label="Imóvel anterior">${svg(I.ant)}</button><button type="button" class="ico" data-viz="1" aria-label="Próximo imóvel">${svg(I.pro)}</button><button type="button" class="ico" data-fecha aria-label="Fechar a ficha">${svg(I.x)}</button></div>
<div class="f-rola"><div class="galeria"><div class="tira" tabindex="0" aria-label="Fotos">${i.f.map((_, n) => `<button type="button" data-foto="${n}" aria-label="Ampliar a foto ${n + 1}"><img src="${esc(FOTO(i, n))}" alt="Foto ${n + 1}: ${esc(i.nome)}" ${n > 2 ? 'loading="lazy"' : ''}></button>`).join('')}</div>${i.f.length > 1 ? `<button type="button" class="ico ant" aria-label="Foto anterior">${svg(I.ant)}</button><button type="button" class="ico pro" aria-label="Próxima foto">${svg(I.pro)}</button>` : ''}<span class="f-num">${plural(i.f.length, 'foto', 'fotos')}${mais > 0 ? ` na prévia, ${i.n} no site` : ''}</span></div>
<div class="f-corpo"><div class="linha">${seloDe(i)}<span class="cod">${esc(i.ci)}</span></div><h2 id="f-nome">${esc(i.nome)}</h2><p class="cod">${esc(i.e)}, CEP ${esc(cep(i.cep))}</p><div class="preco">${reais(i.p)}</div>
<div class="numeros">${i.medidas.map(([n, um, m]) => `<div><b>${n}</b>${n === 1 ? um : m}</div>`).join('')}${i.a ? `<div><b>${i.a} m²</b>${i.t === 'Lote' ? 'área' : 'construída'}</div>` : ''}${i.l && i.l !== i.a ? `<div><b>${i.l} m²</b>${i.t === 'Apartamento' ? 'total' : 'terreno'}</div>` : ''}</div>
<div class="texto">${texto(i.x)}</div></div></div>
<div class="f-acoes"><button type="button" class="bt ouro" data-copia>${svg(I.copia)}<span>Copiar resposta pronta</span></button><a class="bt zap" href="${esc(i.zap)}" target="_blank" rel="noopener">${svg(I.zap)}WhatsApp</a><a class="bt" href="${esc(i.u)}" target="_blank" rel="noopener">${svg(I.fora)}Ver imóvel</a>${i.v ? `<a class="bt" style="grid-column:1/-1" href="${esc(i.v)}" target="_blank" rel="noopener">${svg(I.video)}Ver o vídeo</a>` : ''}</div>`;
    ficha.hidden = false; document.body.classList.add('com-ficha'); filtros(false);
    const cheia = innerWidth <= 760; ficha.setAttribute('aria-modal', String(cheia)); $('#tudo').inert = $('#barra').inert = cheia;
    ficha.querySelector('[data-fecha]').focus({preventScroll: true}); pinta(i);
  }
  const anda = (tira, p) => tira.scrollBy({left: p * tira.clientWidth * .8, behavior: calmo ? 'auto' : 'smooth'});
  ficha.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.viz) { const v = b.dataset.viz; abre(vizinho(aberta, +v)); ficha.querySelector(`[data-viz="${v}"]`).focus(); }
    else if (b.hasAttribute('data-fecha')) fecha(); else if (b.hasAttribute('data-copia')) copia(aberta, b);
    else if (b.dataset.foto) amplia(aberta, +b.dataset.foto); else if (b.matches('.ant,.pro')) anda(ficha.querySelector('.tira'), b.matches('.pro') ? 1 : -1);
  });
  function amplia(i, n) {
    cinema.innerHTML = `<button type="button" class="ico x" aria-label="Fechar">${svg(I.x)}</button><button type="button" class="ico ant" aria-label="Foto anterior">${svg(I.ant)}</button><button type="button" class="ico pro" aria-label="Próxima foto">${svg(I.pro)}</button><div class="tira">${i.f.map((_, k) => `<div><img src="${esc(FOTO(i, k))}" alt="Foto ${k + 1}" ${k === n ? '' : 'loading="lazy"'}></div>`).join('')}</div>`;
    cinema.showModal(); const t = cinema.querySelector('.tira'); t.scrollLeft = n * t.clientWidth;
  }
  const passaCine = p => { const t = cinema.querySelector('.tira'); t.scrollBy({left: p * t.clientWidth, behavior: calmo ? 'auto' : 'smooth'}); };
  cinema.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.matches('.x') ? cinema.close() : passaCine(b.matches('.pro') ? 1 : -1); });
  addEventListener('keydown', e => {
    if (cinema.open) { if (e.key === 'ArrowRight') passaCine(1); if (e.key === 'ArrowLeft') passaCine(-1); return; }
    if (e.key === 'Escape') { if ($('#filtros').hasAttribute('data-aberto')) { filtros(false); $('#abre').focus(); } else if (aberta && !document.getElementById('menu-vidro')?.shadowRoot.querySelector('[data-aberta]')) fecha(); }
    if (aberta && /^Arrow(Left|Right)$/.test(e.key) && document.activeElement.matches('.tira')) { e.preventDefault(); anda(document.activeElement, e.key === 'ArrowRight' ? 1 : -1); }
  });

  /* ---------- vidro: luz que segue o mouse e borda que dobra o fundo ---------- */
  if (fino) {
    let acesa = null;
    document.addEventListener('pointermove', e => { const v = e.target.closest?.('[data-luz]'); if (v !== acesa) { acesa?.removeAttribute('data-acesa'); v?.setAttribute('data-acesa', ''); acesa = v; } if (v) { const r = v.getBoundingClientRect(); v.style.setProperty('--mx', e.clientX - r.left + 'px'); v.style.setProperty('--my', e.clientY - r.top + 'px'); } }, {passive: true});
  }
  const chromium = navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium') && !navigator.userAgentData.mobile;
  if (chromium && !matchMedia('(prefers-reduced-transparency:reduce)').matches) {
    const caixa = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); caixa.setAttribute('aria-hidden', 'true'); caixa.style.cssText = 'position:absolute;width:0;height:0'; document.body.append(caixa);
    const obs = new ResizeObserver(es => es.forEach(({target: v}) => {
      const w = v.offsetWidth, h = v.offsetHeight; if (!w || !h || v.medida === w + 'x' + h) return; v.medida = w + 'x' + h;
      const m = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="r"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient><filter id="f"><feGaussianBlur stdDeviation="8"/></filter></defs><rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" fill="url(#r)"/><rect width="${w}" height="${h}" fill="url(#b)" style="mix-blend-mode:screen"/><rect x="11" y="11" width="${w - 22}" height="${h - 22}" rx="20" fill="#800080" filter="url(#f)"/></svg>`;
      const i = v.querySelector.call(caixa, '#' + v.lente + ' feImage'); i.setAttribute('width', w); i.setAttribute('height', h); i.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(m));
    }));
    document.querySelectorAll('[data-lente]').forEach((v, n) => { v.lente = 'lente-' + n; caixa.insertAdjacentHTML('beforeend', `<filter id="lente-${n}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage result="m" x="0" y="0" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="-90" xChannelSelector="R" yChannelSelector="B"/></filter>`); v.style.setProperty('--lente', `url(#lente-${n})`); v.style.setProperty('--borrao', '9px'); obs.observe(v); });
  }

  /* ---------- cor à vista: as mesmas cores do pé do menu, num botão do alto ---------- */
  function montaCor() {
    const menu = document.getElementById('menu-vidro')?.shadowRoot, pedras = menu?.querySelector('.pedras'); if (!pedras) return;
    const bt = $('#cor'), cx = $('#cores'), ponto = b => { const p = b.querySelector('.pedra'); return `<i class="pedra"${p.hasAttribute('data-luz') ? ' data-luz' : ''} style="--p:${p.style.getPropertyValue('--p')}"></i>`; };
    cx.innerHTML = [...pedras.children].map(b => `<button type="button" data-id="${b.dataset.id}">${ponto(b)}${esc([...b.childNodes].find(n => n.nodeType === 3).data)}</button>`).join('');
    const marca = () => { for (const b of cx.children) b.setAttribute('aria-pressed', String(pedras.querySelector(`[data-id=${b.dataset.id}]`).getAttribute('aria-checked') === 'true')); bt.innerHTML = cx.querySelector('[aria-pressed=true] .pedra').outerHTML; };
    const abreCor = v => { cx.hidden = !v; bt.setAttribute('aria-expanded', String(v)); if (v) filtros(false); };
    bt.hidden = false; marca(); new MutationObserver(marca).observe(pedras, {attributes: true, subtree: true, attributeFilter: ['aria-checked']});
    bt.addEventListener('click', () => abreCor(cx.hidden));
    cx.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pedras.querySelector(`[data-id=${b.dataset.id}]`).click(); abreCor(false); } });
    document.addEventListener('pointerdown', e => { if (!e.target.closest?.('#cor,#cores')) abreCor(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !cx.hidden) { abreCor(false); bt.focus(); } }, true);
  }

  /* ---------- começo ---------- */
  $('#fonte').textContent = `${TODOS.length} imóveis, pelo feed oficial do site marcusbeda.com.br. Atualizado em ${D.em}.`;
  Object.assign(E, window.claude?.hot?.data || {}); window.claude?.hot?.snapshot?.(() => E);
  addEventListener('load', () => { marcaMenu(); montaCor(); });
  destaca(0); aplica();
  const ini = codHash(); if (ini) { const i = TODOS.find(x => x.c === ini); if (i) mostra(i); }
  liga();
  if (!D.previa && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
