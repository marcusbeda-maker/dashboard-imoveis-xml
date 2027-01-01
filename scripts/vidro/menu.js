/* MENU LATERAL DE VIDRO, criacao EMCAZA (01/01/2027). O mesmo menu do Artifacts, pronto para outra ferramenta.
   Carregar no fim do body. Antes dele, a pagina diz o que vai no menu:
     window.MENU_VIDRO = {
       marca: 'EMCAZA', nome: 'Contas', lembrar: 'contas-menu',
       itens: [['Dia a dia', [['Inicio', '/', 'casa'], ['Relatorios', '/relatorios', 'grafico']]]],
     };
   Item: [nome, endereco, icone] ou [nome, endereco, icone, 'nova'] para abrir em outra aba.
   Sem endereco ([nome, null, icone]) o item chama aoEscolher(nome), para ferramenta de uma pagina so.
   lembrar: nome unico da ferramenta; guarda neste aparelho o tema, o modo noite e se o menu ficou fixo. Sem ele, nao guarda nada.
   noite: false tira o botao Modo noite. temas: false tira a escolha de cor.
   Modo noite: o botao liga as regras que a pagina ja tiver em @media (prefers-color-scheme:dark). Sem essas regras, so o menu muda.
   Temas: a cor escolhida fica em --t-o (ouro), --t-ol (claro) e --t-on (texto em cima). Para um botao da pagina acompanhar:
     background:rgb(var(--t-o,240 179 35));color:var(--t-on,#1b1503)
   Um <header data-alto-vidro> filho do body tambem acompanha o tema. Luz do dia segue o sol de Goiania.
   No celular, deixar 72 px livres no alto, a esquerda. */
(() => {
  'use strict';
  const MENU = window.MENU_VIDRO || {}, ITENS = MENU.itens || [];
  const nomeia = k => MENU.lembrar ? MENU.lembrar + '-' + k : '';
  window.evCofre = {nome: nomeia, getItem: k => MENU.lembrar ? localStorage.getItem(nomeia(k)) : null, setItem: (k, v) => { if (MENU.lembrar) localStorage.setItem(nomeia(k), v); }};

  const ICONES = {
    livro: 'M4 5.500A2.500 2.500 0 0 1 6.500 3H19v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 21H19M8 7.500h7',
    grade: 'M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z',
    rede: 'M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM5 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 16.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 16.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.500 6.800 10 10.400M17.500 6.800 14 10.400M6.500 17.200l3.500-3.600M17.500 17.200 14 13.600',
    paleta: 'M12 3a9 9 0 1 0 0 18c1.300 0 2-.9 2-1.900 0-1.300-1-1.600-1-2.700 0-.9.8-1.400 1.800-1.400H17a4 4 0 0 0 4-4C21 6.500 17 3 12 3zM7.500 11.500h.01M10 7.500h.01M14.500 7.300h.01',
    chave: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12.200 19.500 4M16 7.300l2.600 2.600',
    robo: 'M6 8.500h12a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6.500a2 2 0 0 1 2-2zM12 8.500V5M12 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM9 12.500v1.500M15 12.500v1.500',
    pessoas: 'M9 4.500a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 0 0 0-6.400zM3 19.500c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M15.500 4.900a3.200 3.200 0 0 1 0 5.700M17.500 14.400c2.100.7 3.500 2.600 3.500 5.100',
    celular: 'M8 3h8a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 16 21H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3zM11 18h2',
    nota: 'M5 4h14v10l-6 6H5zM19 14h-6v6M8.500 8.500h7M8.500 12h3',
    encaixe: 'M9 6H6.500a6 6 0 0 0 0 12H9M15 6h2.500a6 6 0 0 1 0 12H15M8.500 12h7',
    camadas: 'm12 3 9 4.700-9 4.700-9-4.700zM3.500 12 12 16.500 20.500 12M3.500 16.200 12 20.700l8.500-4.500',
    casamais: 'M4 10.500 12 4l8 6.500V20H4zM12 11.500v5M9.500 14h5',
    predio: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3',
    casa: 'M4 10.500 12 4l8 6.500V20h-5.500v-5.500h-5V20H4z',
    imagem: 'M4 5h16v14H4zM8.500 8.500a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zM4 16.500l4.500-3.700 3 2.400 4-4.200 4.500 4.500',
    pdf: 'M6 3h8l4.500 4.500V21H6zM14 3v4.500h4.500M9 12.500h6.500M9 16h6.500',
    medidor: 'M4 17.500a8.500 8.500 0 1 1 16 0zM12 14.500l3.500-4.500',
    orbita: 'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM18.800 5.200c2 2-.2 6.800-4.100 10.700S5.900 21.100 4.900 19s1-6.500 4.900-10.400 7.400-5 9-3.400z',
    recibo: 'M5.500 3v18l2.200-1.500L9.900 21l2.100-1.500 2.100 1.500 2.200-1.500 2.200 1.500V3zM9 8h6M9 12h6',
    grafico: 'M4 20h16M6.500 16.500v-4M11 16.500V8M15.500 16.500v-6M19 7l-3-3-4.500 3.500',
    ponto: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    lateral: 'M4 5h16v14H4zM9.500 5v14',
    fora: 'M9 6h9v9M18 6 7 17',
    pino: 'M9 4h6l-.8 6 3.300 3.500h-11L9.800 10zM12 13.500V20',
  };

  const doc = document, raiz = doc.documentElement;
  if (doc.getElementById('menu-vidro')) return;
  const estreita = matchMedia('(max-width: 760px)');
  const GUARDA = MENU.lembrar;
  const guarda = v => { if (GUARDA) try { v ? sessionStorage.setItem(GUARDA, '1') : sessionStorage.removeItem(GUARDA); } catch { /* sem armazenamento */ } };
  const guardado = () => { try { return !!GUARDA && sessionStorage.getItem(GUARDA) === '1'; } catch { return false; } };

  /* ---------- aparencia ---------- */
  const CSS = `
:host{all:initial;display:block;--ouro:rgb(var(--t-o,240 179 35));--tx:#f4f7fb;--tx2:#c3cedb;--fio:255 255 255;--mola:cubic-bezier(.3,1.35,.45,1);--calma:cubic-bezier(.22,.8,.26,1);
  font:500 14.5px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--tx)}
*{box-sizing:border-box}
svg{display:block;width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
.veu{position:fixed;inset:0;z-index:890;background:rgb(6 10 16/.5);opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}
.vidro{position:fixed;z-index:900;left:12px;top:12px;bottom:12px;width:68px;display:flex;flex-direction:column;overflow:hidden;border-radius:26px;isolation:isolate;
  background:linear-gradient(165deg,rgb(var(--t-g1,38 50 66)/.66),rgb(var(--t-g2,13 19 29)/.74) 46%,rgb(var(--t-g3,20 28 40)/.7));
  -webkit-backdrop-filter:blur(16px) saturate(1.7) brightness(.72);backdrop-filter:var(--lente,) blur(var(--borrao,16px)) saturate(1.7) brightness(.72);
  box-shadow:0 1px 2px rgb(3 7 12/.5),0 18px 44px -12px rgb(3 7 12/.7),inset 0 1px 0 rgb(var(--fio)/.34),inset 0 -12px 24px -16px rgb(var(--fio)/.2),inset 0 0 0 1px rgb(var(--fio)/.1);
  transition:width .42s var(--calma),box-shadow .3s}
.vidro[data-aberta]{width:274px;background:linear-gradient(165deg,rgb(var(--t-g1,38 50 66)/.72),rgb(var(--t-g2,13 19 29)/.82) 46%,rgb(var(--t-g3,20 28 40)/.78));
  box-shadow:0 1px 2px rgb(3 7 12/.5),0 30px 70px -14px rgb(3 7 12/.85),inset 0 1px 0 rgb(var(--fio)/.4),inset 0 -14px 28px -18px rgb(var(--fio)/.24),inset 0 0 0 1px rgb(var(--fio)/.13)}
/* luz dourada que corre pela borda junto com o mouse */
.vidro::before{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;padding:1.5px;pointer-events:none;opacity:0;transition:opacity .35s;
  background:radial-gradient(150px 150px at var(--mx,50%) var(--my,0px),rgb(var(--t-oh,255 226 150)/.95),rgb(var(--t-o,240 179 35)/.35) 45%,transparent 72%);
  -webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.vidro::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
  background:radial-gradient(120% 90px at 30% 0,rgb(var(--fio)/.16),transparent 70%),linear-gradient(100deg,rgb(var(--fio)/.1),transparent 14%)}
.vidro[data-luz]::before{opacity:1}
.topo{flex:none;display:flex;align-items:center;height:64px;padding:0 12px;gap:12px}
button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
.abrir{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:15px;color:var(--ouro);transition:background .2s}
.abrir:hover{background:rgb(var(--fio)/.12)}
.marca{flex:1;min-width:0;white-space:nowrap}
.marca b{display:block;font-size:15px;font-weight:750;letter-spacing:.09em}
.marca span{display:block;margin-top:3px;font-size:12.5px;color:var(--tx2)}
.fixar{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:13px;color:var(--tx2)}
.fixar svg{width:19px;height:19px;transition:transform .35s var(--mola)}
.fixar:hover{background:rgb(var(--fio)/.12);color:var(--tx)}
.vidro[data-fixa] .fixar{color:var(--t-on,#1b1503);background:var(--ouro)}
.vidro[data-fixa] .fixar svg{transform:rotate(-38deg)}
nav{position:relative;flex:1;min-height:0;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;padding:0 12px 16px;
  -webkit-mask:linear-gradient(transparent,#000 10px calc(100% - 26px),transparent);mask:linear-gradient(transparent,#000 10px calc(100% - 26px),transparent)}
nav::-webkit-scrollbar{display:none}
h2{position:relative;display:flex;align-items:center;height:26px;margin:0;padding:6px 0 0 12px;font-size:12px;font-weight:600;color:var(--tx2);white-space:nowrap}
h2 span{opacity:0;transition:opacity .2s}
h2::before{content:"";position:absolute;left:14px;top:15px;width:16px;height:1px;background:rgb(var(--fio)/.28);transition:opacity .2s}
h2:first-of-type{height:22px;padding-top:0}h2:first-of-type::before{opacity:0}
ul{list-style:none;margin:0;padding:0}
.item{position:relative;width:100%;z-index:1;display:flex;align-items:center;gap:13px;height:38px;padding:0 11.5px;border-radius:14px;color:var(--tx);text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}
li{display:block}.item svg{flex:none}
.item span{flex:1;min-width:0;line-height:1.7;overflow:hidden;text-overflow:ellipsis;opacity:0;transform:translateX(-8px);transition:opacity .2s,transform .35s var(--calma)}
.item .fora{width:14px;height:14px;color:var(--tx2);opacity:0;transition:opacity .2s}
.item[aria-current]{color:var(--ouro);font-weight:700}
.marca,.fixar{opacity:0;transition:opacity .2s}
.vidro[data-aberta] :is(.item span,.item .fora,h2 span,.marca,.fixar){opacity:1;transform:none}
.vidro[data-aberta] h2::before{opacity:0}
/* a gota: um so realce de vidro que escorre de um item para o outro */
.gota{position:absolute;z-index:0;left:12px;right:12px;top:0;height:38px;border-radius:14px;pointer-events:none;opacity:0;
  background:linear-gradient(170deg,rgb(var(--fio)/.24),rgb(var(--fio)/.09));
  box-shadow:inset 0 1px 0 rgb(var(--fio)/.5),inset 0 0 0 1px rgb(var(--fio)/.1),inset 0 -8px 12px -8px rgb(var(--t-o,240 179 35)/.35),0 6px 16px -8px rgb(3 7 12/.9);
  transition:transform .42s var(--mola),opacity .2s}
.gota[data-vista]{opacity:1}
:focus-visible{outline:2px solid var(--ouro);outline-offset:-2px}
.lentes{position:absolute;width:0;height:0}

@media (pointer:coarse){.item,.gota{height:46px}}
@media (max-width:760px){
  .vidro{left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));bottom:max(10px,env(safe-area-inset-bottom));width:min(296px,calc(100vw - 62px));
    visibility:hidden;transform:translateX(calc(-100% - 24px));transition:transform .42s var(--calma),visibility 0s .42s}
  .vidro[data-aberta]{width:min(296px,calc(100vw - 62px));visibility:visible;background:linear-gradient(165deg,rgb(var(--t-g1,42 54 71)/.93),rgb(var(--t-g2,14 20 30)/.95) 46%,rgb(var(--t-g3,21 29 42)/.94));transform:none;transition:transform .42s var(--calma)}
  .veu[data-aberta]{opacity:1;visibility:visible;transition:opacity .25s}
  .fixar{display:none}
}
/* botao do celular: parado no mesmo ponto da tela, tambem durante a rolagem */
.celular{display:none;position:fixed;z-index:880;left:var(--bx,14px);top:var(--by,12px);place-items:center;width:46px;height:46px;border-radius:16px;color:var(--ouro);
  background:linear-gradient(165deg,rgb(var(--t-g1,38 50 66)/.72),rgb(var(--t-g2,13 19 29)/.8));-webkit-backdrop-filter:blur(14px) saturate(1.7) brightness(.8);backdrop-filter:blur(14px) saturate(1.7) brightness(.8);
  box-shadow:0 8px 20px -8px rgb(3 7 12/.7),inset 0 1px 0 rgb(var(--fio)/.4),inset 0 0 0 1px rgb(var(--fio)/.14)}
.celular svg{width:23px;height:23px}
@media (max-width:760px){.celular{display:grid}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.vidro,.vidro[data-aberta]{background:#172130}}
@media (prefers-reduced-transparency:reduce){.vidro,.vidro[data-aberta]{background:#172130;-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;transition-delay:0s!important}.vidro[data-luz]::before{opacity:0}}
@media (forced-colors:active){.vidro{border:1px solid CanvasText;background:Canvas}.item[aria-current]{outline:1px solid Highlight}}
@media print{.vidro,.veu,.celular{display:none}}`;

  const CSS_PAGINA = `@media (min-width:761px){html.com-menu-vidro body{padding-left:92px!important}}
@media print{html.com-menu-vidro body{padding-left:0!important}}`;

  /* ---------- montagem ---------- */
  const SVG = 'http://www.w3.org/2000/svg';
  const icone = (nome, classe) => {
    const s = doc.createElementNS(SVG, 'svg'), p = doc.createElementNS(SVG, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    if (classe) s.setAttribute('class', classe);
    p.setAttribute('d', ICONES[nome] || ICONES.ponto); s.append(p); return s;
  };
  const el = (tag, props = {}, ...filhos) => {
    const e = doc.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v);
    e.append(...filhos); return e;
  };
  const estiloPagina = el('style', {textContent: CSS_PAGINA});
  const casa = el('div', {id: 'menu-vidro'});
  const sombra = casa.attachShadow({mode: 'open'});
  const veu = el('div', {className: 'veu'});
  const abrir = el('button', {type: 'button', className: 'abrir', 'aria-controls': 'lista'}, icone('lateral'));
  const fixar = el('button', {type: 'button', className: 'fixar', tabIndex: -1, title: 'Fixar o menu aberto'}, icone('pino'));
  fixar.setAttribute('aria-label', 'Fixar o menu aberto');
  const marca = el('div', {className: 'marca'}, el('b', {textContent: MENU.marca || 'EMCAZA'}), el('span', {textContent: MENU.nome || ''}));
  marca.setAttribute('aria-hidden', 'true');
  const gota = el('div', {className: 'gota'});
  const lista = el('nav', {id: 'lista'}, gota);
  lista.setAttribute('aria-label', 'Menu ' + (MENU.nome || 'principal'));
  const vidro = el('div', {className: 'vidro'}, el('div', {className: 'topo'}, abrir, marca, fixar), lista);
  sombra.append(el('style', {textContent: CSS}), veu, vidro);

  const limpa = h => { try { const u = new URL(h, location.href); return u.origin + u.pathname.replace(/index\.html$/, '') + u.hash; } catch { return h; } };
  const aqui = limpa(location.pathname);
  function item([nome, href, ic, nova]) {
    const a = el(href ? 'a' : 'button', {className: 'item'}, icone(ic), el('span', {textContent: nome}));
    if (href) a.href = href; else { a.type = 'button'; a.addEventListener('click', () => escolhe(a, nome)); }
    if (href && nova) { a.target = '_blank'; a.rel = 'noopener'; a.append(icone('fora', 'fora')); a.setAttribute('aria-label', nome + ' (abre em outra aba)'); }
    if (href && limpa(href) === aqui) a.setAttribute('aria-current', 'page');
    return el('li', {}, a);
  }
  function escolhe(a, nome) {
    for (const x of lista.querySelectorAll('[aria-current]')) x.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'page'); pousa(); MENU.aoEscolher?.(nome);
  }
  function grupo(nome, itens) {
    const ul = el('ul', {}, ...itens.map(item));
    ul.setAttribute('aria-label', nome);
    const h = el('h2', {}, el('span', {textContent: nome}));
    lista.append(h, ul); return ul;
  }
  for (const [nome, itens] of ITENS) grupo(nome, itens);

  /* ---------- abrir, fixar e fechar ---------- */
  let fixa = false, sobre = false, trava = false, espera = 0, teclado = false, botaoCel;
  const aberta = () => vidro.hasAttribute('data-aberta');
  function pinta() {
    const ab = fixa || sobre;
    vidro.toggleAttribute('data-aberta', ab);
    veu.toggleAttribute('data-aberta', ab);
    vidro.toggleAttribute('data-fixa', fixa);
    lista.inert = !ab;
    fixar.tabIndex = ab ? 0 : -1;
    fixar.setAttribute('aria-pressed', String(fixa));
    for (const b of [abrir, botaoCel]) {
      b.setAttribute('aria-expanded', String(ab));
      b.setAttribute('aria-label', ab ? 'Fechar o menu' : 'Abrir o menu');
    }
  }
  function prende(mouse) { fixa = true; trava = false; guarda(mouse && !estreita.matches); pinta(); }
  function fecha(devolve) {
    clearTimeout(espera);
    const dentro = sombra.activeElement;
    fixa = sobre = teclado = false; trava = vidro.matches(':hover'); guarda(false); pinta(); pousa();
    if (devolve && dentro) (estreita.matches ? botaoCel : abrir).focus({preventScroll: true});
  }
  /* a gota descansa na pagina atual */
  function pousa(alvo = lista.querySelector('[aria-current]')) {
    gota.toggleAttribute('data-vista', !!alvo);
    if (alvo) gota.style.transform = `translateY(${alvo.offsetTop}px)`;
  }

  vidro.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return;
    vidro.toggleAttribute('data-luz', true);
    clearTimeout(espera);
    if (!trava && !estreita.matches) espera = setTimeout(() => { sobre = true; pinta(); }, 70);
  });
  vidro.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'mouse') return;
    vidro.toggleAttribute('data-luz', false);
    clearTimeout(espera); trava = false; pousa();
    espera = setTimeout(() => { sobre = false; pinta(); }, 220);
  });
  vidro.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = vidro.getBoundingClientRect();
    vidro.style.setProperty('--mx', e.clientX - r.left + 'px');
    vidro.style.setProperty('--my', e.clientY - r.top + 'px');
  });
  let ultimo = 'mouse';
  vidro.addEventListener('pointerdown', e => { ultimo = e.pointerType; });
  vidro.addEventListener('click', e => {
    if (e.target.closest?.('.item')) { if (estreita.matches || ultimo !== 'mouse') fecha(); return; }
    if (e.detail === 0) teclado = true;
    const botao = e.target.closest?.('button');
    if (botao && fixa) return fecha(teclado);
    prende(ultimo === 'mouse' && e.detail !== 0);
  });
  veu.addEventListener('click', () => fecha());
  lista.addEventListener('pointerover', e => { const a = e.target.closest?.('.item'); if (a && e.pointerType === 'mouse') pousa(a); });
  lista.addEventListener('focusin', e => { const a = e.target.closest?.('.item'); if (a && a.matches(':focus-visible')) pousa(a); });
  vidro.addEventListener('focusout', e => { if (teclado && e.relatedTarget && !vidro.contains(e.relatedTarget)) fecha(); });
  doc.addEventListener('keydown', e => { if (e.key === 'Escape' && aberta()) fecha(true); }, true);
  doc.addEventListener('pointerdown', e => {
    if (!aberta()) return;
    const c = e.composedPath();
    if (!c.includes(casa)) fecha();
  }, true);

  /* ---------- botao do celular ---------- */
  botaoCel = el('button', {type: 'button', className: 'celular', 'aria-controls': 'lista'}, icone('lateral'));
  veu.before(botaoCel);
  botaoCel.addEventListener('click', e => {
    if (aberta()) return fecha();
    teclado = e.detail === 0; prende(false);
    if (teclado) requestAnimationFrame(() => lista.querySelector('.item').focus());
  });
  /* ---------- lente: dobra o fundo na borda do vidro. So no Chrome e no Edge de computador; nos outros fica o vidro fosco ---------- */
  function lente() {
    const chromium = navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium') && !navigator.userAgentData.mobile;
    if (!chromium || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    const s = doc.createElementNS(SVG, 'svg');
    s.setAttribute('class', 'lentes'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<filter id="lente" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage result="mapa" x="0" y="0" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="mapa" scale="-70" xChannelSelector="R" yChannelSelector="B"/></filter>';
    sombra.append(s);
    const img = s.querySelector('feImage');
    let ult = '';
    new ResizeObserver(() => {
      const w = Math.round(vidro.offsetWidth), h = Math.round(vidro.offsetHeight);
      if (!w || !h || ult === w + 'x' + h) return;
      ult = w + 'x' + h;
      const m = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="r"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient><filter id="f"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" fill="url(#r)"/><rect width="${w}" height="${h}" fill="url(#b)" style="mix-blend-mode:screen"/><rect x="9" y="9" width="${w - 18}" height="${h - 18}" rx="20" fill="#800080" filter="url(#f)"/></svg>`;
      img.setAttribute('width', w); img.setAttribute('height', h);
      img.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(m));
    }).observe(vidro);
    vidro.style.setProperty('--lente', 'url(#lente)');
    vidro.style.setProperty('--borrao', '7px');
  }

  /* ---------- entra em cena ---------- */
  doc.head.append(estiloPagina);
  doc.body.prepend(casa);
  raiz.classList.add('com-menu-vidro');
  const inicio = !lista.querySelector('[aria-current]') && lista.querySelector('button.item');
  if (inicio) inicio.setAttribute('aria-current', 'page');
  if (guardado() && !estreita.matches) fixa = true;
  pinta();
  lente();
  const marcada = lista.querySelector('[aria-current]');
  if (marcada) lista.scrollTop = marcada.offsetTop - lista.clientHeight / 2;
  pousa();
  /* ao trocar entre tela larga e estreita, ou ao voltar pelo historico no celular, comeca fechada */
  estreita.addEventListener('change', () => { fecha(); trava = false; });
  addEventListener('pageshow', e => { if (e.persisted && (estreita.matches || !guardado())) { fecha(); trava = false; } });
})();

/* Modo noite: botao no pe do menu; liga as regras @media (prefers-color-scheme:dark) da pagina */
(() => {
  'use strict';
  const doc = document, raiz = doc.documentElement;
  const vidro = doc.getElementById('menu-vidro')?.shadowRoot?.querySelector('.vidro');
  if (!vidro || vidro.querySelector('.modo') || (window.MENU_VIDRO || {}).noite === false) return;
  const sistema = matchMedia('(prefers-color-scheme: dark)');
  const CHAVE = 'ev-modo';
  let escolha = null, mandado = null;             /* mandado: o tema Luz do dia segue a hora; a escolha guardada nao muda */
  const le = () => { try { const v = evCofre.getItem(CHAVE); escolha = v === 'noite' || v === 'dia' ? v : null; } catch { /* vale so nesta pagina */ } };
  le();

  /* regras de tela escura que as paginas ja tem */
  const regras = new Set();
  function junta(lista) {
    for (const r of lista) {
      if (r.media && /^\(prefers-color-scheme:\s*dark\)$/.test(r.media.mediaText.trim())) regras.add(r);
      else if (r.cssRules?.length && !(r instanceof CSSStyleRule)) junta(r.cssRules);
    }
  }
  const caca = () => { for (const f of doc.styleSheets) { try { junta(f.cssRules); } catch { /* folha de outro site */ } } };

  /* ---------- botao ---------- */
  const css = doc.createElement('style');
  css.textContent = `.pe{flex:none;padding:8px 12px 12px;border-top:1px solid rgb(255 255 255/.12)}
.modo{display:flex;align-items:center;gap:13px;width:100%;height:44px;padding:0 11.5px;border-radius:14px;color:#f4f7fb;white-space:nowrap;overflow:hidden}
.modo:hover{background:rgb(255 255 255/.12)}.modo svg{flex:none}
.modo .nome{flex:1;min-width:0;line-height:1.25;opacity:0;transition:opacity .2s}.modo small{display:block;font-size:12px;font-weight:500;color:#c3cedb}
.chave{flex:none;width:36px;height:21px;padding:3px;border-radius:11px;background:rgb(255 255 255/.2);box-shadow:inset 0 1px 2px rgb(3 7 12/.5);opacity:0;transition:background .25s,opacity .2s}
.chave::after{content:"";display:block;width:15px;height:15px;border-radius:50%;background:#f4f7fb;transition:transform .35s cubic-bezier(.3,1.35,.45,1)}
.vidro[data-aberta] :is(.modo .nome,.chave){opacity:1}
.modo[aria-pressed=true] svg{color:rgb(var(--t-o,240 179 35))}.modo[aria-pressed=true] svg path{fill:rgb(var(--t-o,240 179 35)/.28)}
.modo[aria-pressed=true] .chave{background:rgb(var(--t-o,240 179 35))}.modo[aria-pressed=true] .chave::after{transform:translateX(15px);background:var(--t-on,#1b1503)}
@media (max-width:760px){.modo .nome,.chave{opacity:1}}`;
  const pe = doc.createElement('div'); pe.className = 'pe';
  pe.innerHTML = '<button type="button" class="modo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.200A8.300 8.300 0 0 1 9.800 4 8.300 8.300 0 1 0 20 14.200z"/></svg><span class="nome">Modo noite</span><span class="chave"></span></button>';
  const botao = pe.firstChild;
  botao.setAttribute('aria-label', 'Modo noite');
  vidro.getRootNode().append(css); vidro.append(pe);

  function aplica() {
    const noite = mandado ? mandado === 'noite' : escolha ? escolha === 'noite' : sistema.matches;
    caca();
    for (const r of regras) r.media.mediaText = noite ? 'all' : 'not all';
    raiz.dataset.evModo = noite ? 'noite' : 'dia';
    raiz.style.colorScheme = noite ? 'dark' : 'light';
    botao.setAttribute('aria-pressed', String(noite));
  }
  botao.addEventListener('click', e => {
    e.stopPropagation();                         /* nao fixa a sidebar */
    const novo = raiz.dataset.evModo === 'noite' ? 'dia' : 'noite';
    if (window.evModo.toque?.(novo)) return;    /* na Luz do dia, quem guarda o toque e ela */
    escolha = novo;
    try { evCofre.setItem(CHAVE, escolha); } catch { /* vale so nesta pagina */ }
    aplica();
  });
  window.evModo = {toque: null, manda(v) { if (v !== mandado) { mandado = v; aplica(); } }};
  sistema.addEventListener('change', aplica);
  addEventListener('storage', e => { if (e.key === evCofre.nome(CHAVE)) { le(); aplica(); } });
  addEventListener('pageshow', e => { if (e.persisted) { le(); aplica(); } });
  aplica();
})();

/* Temas de cor e Luz do dia: botao no pe do menu. Tema novo: uma linha em TEMAS */
(() => {
  'use strict';
  const doc = document, raiz = doc.documentElement;
  const vidro = doc.getElementById('menu-vidro')?.shadowRoot?.querySelector('.vidro');
  if (!vidro || vidro.querySelector('.tema') || (window.MENU_VIDRO || {}).temas === false) return;
  /* nome, tom da cor, forca da cor, tom da segunda luz do fundo, claridade do vidro (1 = normal) */
  const TEMAS = {
    ouro: ['Grafite e ouro'],
    safira: ['Safira', 255, 1, 215, 1], esmeralda: ['Esmeralda', 158, .95, 110, 1], rubelita: ['Rubelita', 358, 1, 320, 1],
    topazio: ['Topázio', 52, 1, 85, 1], ametista: ['Ametista', 302, 1, 345, 1], agua: ['Água-marinha', 212, .75, 180, 1],
    peridoto: ['Peridoto', 122, 1, 95, 1], onix: ['Ônix', 270, .04, 270, .62], diamante: ['Diamante', 250, .14, 230, 1.25],
    luz: ['Luz do dia'],
  };
  const CHAVE = 'ev-tema';
  let tema = 'ouro';
  const le = () => { try { const v = evCofre.getItem(CHAVE); tema = Object.hasOwn(TEMAS, v) ? v : 'ouro'; } catch { /* vale so nesta pagina */ } };
  le();

  /* oklch para "r g b"; se a cor nao existe na tela, perde forca ate existir */
  function cor(L, C, h) {
    const a = h * Math.PI / 180;
    for (let c = C; ; c -= .004) {
      const A = Math.cos(a) * Math.max(c, 0), B = Math.sin(a) * Math.max(c, 0);
      const l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.291485548 * B) ** 3;
      const r = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
      if (c <= 0 || r.every(x => x > -.0005 && x < 1.0005)) return r.map(x => { x = Math.min(1, Math.max(0, x)); return Math.round(255 * (x <= .0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055)); }).join(' ');
    }
  }
  const rgb = (...x) => `rgb(${cor(...x)})`;
  function folha(id) {
    const [, h, k, h2, v] = TEMAS[id];
    if (h === undefined) return '';
    const S = `html[data-ev-tema="${id}"]`, N = `${S}[data-ev-modo="noite"]`;
    return `${S}{--t-o:${cor(.79, .155 * k, h)};--t-ol:${cor(.86, .125 * k, h)};--t-oh:${cor(.93, .08 * k, h)};--t-os:${cor(.66, .15 * k, h)};--t-oe:${cor(.4, .06 * k, h)};--t-on:${rgb(.2, .05 * k, h)};
--t-g1:${cor(.31 * v, .062 * k, h)};--t-g2:${cor(.187 * v, .042 * k, h)};--t-g3:${cor(.225 * v, .05 * k, h)}}
${S}:is(.ev-vidro,.ev-cards){--halo:${cor(.96, .05 * k, h)};--br:${rgb(.37, .11 * k, h)};--ln:rgb(${cor(.3, .05 * k, h)}/.24);--c1:${rgb(.94, .018 * k, h)};--c2:${rgb(.87, .034 * k, h)};--b1:${rgb(.9, .09 * k, h2)};--b2:${rgb(.8, .1 * k, h)};--b3:${rgb(.84, .07 * k, h2 + 30)};
--traco:${rgb(.47, .09 * k, h)};--lote:${rgb(.78, .15 * k, h)};--lote2:${rgb(.6, .11 * k, h2)}}
${S} body>header[data-alto-vidro]{background:linear-gradient(180deg,rgb(${cor(.33 * v, .07 * k, h)}),rgb(${cor(.27 * v, .06 * k, h)}))!important}
${N}:is(.ev-vidro,.ev-cards){--tinta:${cor(.65, .07 * k, h)};--halo:${cor(.88, .11 * k, h)};--br:${rgb(.865, .075 * k, h)};--ac:${rgb(.84, .12 * k, h)};--ln:rgb(${cor(.87, .03 * k, h)}/.2);--c1:${rgb(.215, .034 * k, h)};--c2:${rgb(.165, .024 * k, h)};--b1:${rgb(.305, .06 * k, h2)};--b2:${rgb(.31, .075 * k, h)};--b3:${rgb(.31, .055 * k, h2 + 30)};
--rua:${rgb(.35, .055 * k, h)};--traco:${rgb(.74, .08 * k, h)};--lote:${rgb(.62, .12 * k, h)};--lote2:${rgb(.52, .1 * k, h2)}}`;
  }
  const cores = doc.createElement('style');
  cores.textContent = Object.keys(TEMAS).map(folha).join('\n');
  cores.media = 'screen';
  doc.head.append(cores);

  /* ---------- Luz do dia ---------- */
  const TOM = ['t-o', 't-ol', 't-oh', 't-os', 't-oe', 't-g1', 't-g2', 't-g3', 'c1', 'c2', 'b1', 'b2', 'b3', 'rua', 'traco', 'lote', 'lote2', 'br'];
  const hora = (pecas, ...fundo) => [...pecas.split(';'), ...fundo.map(x => typeof x === 'string' ? x : cor(...x))].map(x => x.split(' ').map(Number));
  const LUZ = {
    aurora: hora('255 176 138;255 205 178;255 228 212;226 120 84;96 62 60;58 38 58;28 17 34;38 24 42', [.94, .045, 70], [.86, .07, 25], [.92, .11, 70], [.84, .1, 25], [.88, .09, 330], '255 255 255', [.47, .08, 320], [.8, .13, 60], [.62, .1, 330], [.35, .1, 320]),
    claro: hora('240 179 35;255 201 77;255 226 150;224 162 26;84 74 48;38 50 66;13 19 29;20 28 40', '226 235 243', '201 215 229', '247 220 156', '156 196 230', '165 214 207', '255 255 255', '44 95 141', '240 179 35', '63 134 189', '10 64 105'),
    tarde: hora('255 158 92;255 190 134;255 216 180;224 106 40;104 56 44;64 34 62;32 15 40;42 21 48', [.87, .045, 62], [.79, .07, 35], [.85, .11, 62], [.77, .1, 35], [.81, .09, 305], '255 255 255', [.47, .08, 300], [.8, .13, 50], [.62, .1, 305], [.35, .1, 300]),
    lusco: hora('255 170 110;255 200 150;255 222 190;224 120 60;96 58 60;56 34 66;26 14 38;36 20 46', [.22, .05, 320], [.16, .045, 290], [.36, .09, 40], [.3, .08, 350], [.27, .07, 290], [.35, .05, 310], [.72, .07, 310], [.8, .13, 60], [.5, .1, 330], [.88, .06, 330]),
    noite: hora('255 208 112;255 220 142;255 232 180;220 160 50;84 74 48;24 32 66;8 11 28;14 19 42', [.2, .045, 268], [.145, .035, 268], [.3, .06, 275], [.27, .07, 290], [.25, .05, 240], [.34, .05, 268], [.72, .07, 268], [.86, .15, 85], [.5, .1, 290], [.87, .07, 268]),
  };
  /* mistura duas cores sem passar pelo cinza sujo: conta na luz real, nao no numero da tela */
  const mistura = (a, b, p) => a.map((v, i) => v.map((x, k) => Math.round(((x / 255) ** 2.2 * (1 - p) + (b[i][k] / 255) ** 2.2 * p) ** (1 / 2.2) * 255)));
  /* nascer e por do sol em Goiania neste dia, na hora do aparelho; aparelho em outro fuso usa 6h e 18h */
  function sol(d) {
    if (d.getTimezoneOffset() !== 180) return [6, 18];
    const n = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5), g = Math.PI / 180, B = 2 * Math.PI * (n - 81) / 364;
    const dec = 23.45 * g * Math.sin(2 * Math.PI * (284 + n) / 365), lat = -16.68 * g, meio = 12 + 49.25 / 15 - 3 - (9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B)) / 60;
    const meia = Math.acos((Math.sin(-.833 * g) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / g / 15;
    return [meio - meia, meio + meia];
  }
  const ANTES = .35, DEPOIS = .4, MAO = 'ev-luz-mao';   /* vira dia 21 min antes de nascer e noite 24 min depois de se por */
  const em = (d, h) => +new Date(d.getFullYear(), d.getMonth(), d.getDate()) + h * 36e5;
  const relogio = t => { const d = new Date(t); return d.getHours() + 'h' + String(d.getMinutes()).padStart(2, '0'); };
  const luz = doc.createElement('style'); luz.media = 'screen';
  let mao = null, momento = '';
  const leMao = () => { try { mao = JSON.parse(evCofre.getItem(MAO)); } catch { /* vale so nesta pagina */ } };
  leMao();
  function ilumina() {
    const d = new Date(), [n, p] = sol(d), h = Math.floor((d.getHours() * 60 + d.getMinutes()) / 5) / 12;
    const certa = (+d - em(d, 0)) / 36e5, natural = certa >= n - ANTES && certa < p + DEPOIS ? 'dia' : 'noite';
    if (mao && !(mao.ate > +d && mao.modo !== natural)) mao = null;
    if (window.evModo) window.evModo.manda(mao ? mao.modo : natural); else raiz.dataset.evModo = natural;
    const modo = raiz.dataset.evModo || natural;
    /* pontos do dia: [hora, cor]; entre dois pontos, mistura */
    let a = LUZ.claro, b = a, f = 0, brilho = null;
    const entre = pts => { let i = 0; while (i < pts.length - 2 && hh >= pts[i + 1][0]) i++; a = LUZ[pts[i][1]]; b = LUZ[pts[i + 1][1]]; f = Math.min(1, Math.max(0, (hh - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))); momento = pts[f < .5 ? i : i + 1][2]; };
    let hh = h;
    if (modo === 'dia' && natural === 'dia') entre([[n - ANTES, 'aurora', 'amanhecer'], [n + .6, 'aurora', 'amanhecer'], [n + 2.2, 'claro', 'dia claro'], [p - 2.2, 'claro', 'dia claro'], [p - .5, 'tarde', 'entardecer'], [p + DEPOIS, 'tarde', 'entardecer']]);
    else if (modo === 'noite' && natural === 'noite') {
      if (hh < 12) hh += 24;
      entre([[p + DEPOIS, 'lusco', 'anoitecer'], [p + 1.6, 'noite', 'noite'], [n + 22.4, 'noite', 'noite'], [n + 24 - ANTES, 'lusco', 'madrugada']]);
      brilho = .35 + .2 * (a === b ? 1 : a === LUZ.noite ? 1 - f : f);
    } else if (modo === 'noite') { a = b = LUZ.noite; brilho = .55; }
    const x = a === b || !f ? a : f === 1 ? b : mistura(a, b, f), v = {};
    TOM.forEach((t, i) => { v[t] = x[i].join(' '); });
    const arco = Math.round(Math.min(1, Math.max(0, (h - n) / (p - n))) * 24) / 24 * Math.PI;      /* a luz anda da esquerda para a direita */
    const claridade = natural === 'dia' && modo === 'dia' ? `${(-.95 * Math.cos(arco)).toFixed(2)} ${(-.35 - .6 * Math.sin(arco)).toFixed(2)}` : '.5 -.85';
    const S = 'html[data-ev-tema="luz"]', txt = `${S}{${TOM.slice(0, 8).map(t => `--${t}:${v[t]}`).join(';')};--sol:${claridade}}
${S}:is(.ev-vidro,.ev-cards){${TOM.slice(8).map(t => `--${t}:rgb(${v[t]})`).join(';')}${brilho ? `;--teto:.32;--lotef:${brilho.toFixed(2)}` : ''}}${brilho ? `
${S}.ev-vidro:is(.ev-inteiro,[data-ev-simples]){--lotef:.16}` : ''}`;   /* sem a lente, o texto fica direto sobre as quadras: acendem menos */
    if (luz.textContent !== txt) { luz.textContent = txt; if (!luz.isConnected) doc.head.append(luz); raiz.setAttribute('data-ev-tema', 'luz'); }
    return mao ? `Luz do dia, ${mao.modo} até ${relogio(mao.ate)}` : `Luz do dia, ${momento}`;
  }
  function toque(novo) {
    const d = new Date(), t = +d; let ate = 0;
    for (const k of [0, 1]) { const q = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k), [n, p] = sol(q); for (const x of [em(q, n - ANTES), em(q, p + DEPOIS)]) if (!ate && x > t) ate = x; }
    mao = {modo: novo, ate};
    try { evCofre.setItem(MAO, JSON.stringify(mao)); } catch { /* vale so nesta pagina */ }
    aplica(); return true;
  }

  /* ---------- botao e lista, no pe da sidebar ---------- */
  const css = doc.createElement('style');
  css.textContent = `.tema{display:flex;align-items:center;gap:13px;width:100%;height:44px;padding:0 11.5px;border-radius:14px;color:#f4f7fb;white-space:nowrap;overflow:hidden}
.tema:hover{background:rgb(255 255 255/.12)}
.pedra{--p:240 179 35;position:relative;flex:none;width:21px;height:21px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#fff 0 6%,rgb(255 255 255/.55) 14%,transparent 38%),radial-gradient(circle at 62% 78%,rgb(255 255 255/.45),transparent 42%),rgb(var(--p));
  box-shadow:inset 0 0 0 1px rgb(255 255 255/.5),inset 0 -3px 5px rgb(3 7 12/.28),0 2px 6px -1px rgb(3 7 12/.6)}.pedras .pedra{width:18px;height:18px}
.tema .nome{flex:1;min-width:0;line-height:1.25;opacity:0;transition:opacity .2s}.tema small{display:block;font-size:12px;font-weight:500;color:#c3cedb}
.tema .ponta{width:16px;height:16px;opacity:0;transition:opacity .2s,transform .35s cubic-bezier(.3,1.35,.45,1)}
.vidro[data-aberta] .tema :is(.nome,.ponta){opacity:1}
.tema[aria-expanded=true] .ponta{transform:rotate(180deg)}
.pedras{display:grid;grid-template-columns:minmax(0,1.24fr) minmax(0,1fr);gap:2px;overflow:hidden;height:0;visibility:hidden;opacity:0;transition:height .36s cubic-bezier(.22,.8,.26,1),opacity .25s,visibility 0s .36s}
.vidro[data-aberta] .pedras[data-aberta]{height:var(--h,228px);visibility:visible;opacity:1;transition:height .36s cubic-bezier(.22,.8,.26,1),opacity .25s}
.pedras button{display:flex;align-items:center;gap:8px;min-width:0;height:36px;padding:0 7px;border-radius:12px;font-size:13px;color:#f4f7fb;white-space:nowrap}
.pedras button[data-id=luz]{grid-column:1/-1}.pedras button small{margin-left:auto;font-size:12px;color:#c3cedb}
.pedra[data-luz]{background:radial-gradient(circle at 34% 26%,#fff 0 6%,rgb(255 255 255/.55) 14%,transparent 38%),conic-gradient(from 210deg,#ffb48a,#9cc4e6 30%,#ffd24a 45%,#ff8a4c 60%,#2a2f6e 74%,#171b46 88%,#ffb48a)}
.pedras button:hover{background:rgb(255 255 255/.14)}
.pedras button[aria-checked=true]{color:rgb(var(--t-ol,255 201 77));background:rgb(var(--t-o,240 179 35)/.18);box-shadow:inset 0 0 0 1px rgb(var(--t-o,240 179 35)/.65)}
@media (max-width:760px){.tema :is(.nome,.ponta){opacity:1}.pedras button{height:44px}.vidro[data-aberta] .pedras[data-aberta]{--h:274px}}
@media (prefers-reduced-motion:reduce){.pedras,.tema *{transition-duration:.01ms!important}}`;
  let pe = vidro.querySelector('.pe');
  if (!pe) {
    pe = doc.createElement('div'); pe.className = 'pe'; vidro.append(pe);
    css.textContent += '.pe{flex:none;padding:8px 12px 12px;border-top:1px solid rgb(255 255 255/.12)}';
  }
  const amostra = id => id === 'ouro' || id === 'luz' ? '240 179 35' : id === 'onix' ? '38 40 46' : cor(id === 'diamante' ? .93 : .74, .16 * TEMAS[id][2], TEMAS[id][1]);
  const pedra = id => { const p = doc.createElement('span'); p.className = 'pedra'; p.style.setProperty('--p', amostra(id)); p.toggleAttribute('data-luz', id === 'luz'); return p; };
  const botao = doc.createElement('button'), lista = doc.createElement('div');
  botao.type = 'button'; botao.className = 'tema';
  botao.innerHTML = '<span class="nome">Tema<small></small></span><svg class="ponta" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14.500 6-6 6 6"/></svg>';
  botao.prepend(pedra(tema));
  lista.className = 'pedras'; lista.setAttribute('role', 'radiogroup'); lista.setAttribute('aria-label', 'Tema de cor');
  for (const id in TEMAS) {
    const b = doc.createElement('button'); b.type = 'button'; b.dataset.id = id; b.setAttribute('role', 'radio'); b.append(pedra(id), TEMAS[id][0]); if (id === 'luz') b.insertAdjacentHTML('beforeend', '<small>muda com a hora</small>'); lista.append(b);
  }
  vidro.getRootNode().append(css); pe.prepend(lista, botao);

  let aberta = false;
  const abre = v => { aberta = v; lista.toggleAttribute('data-aberta', v); botao.setAttribute('aria-expanded', String(v)); };
  function aplica() {
    if (tema === 'ouro') raiz.removeAttribute('data-ev-tema'); else raiz.setAttribute('data-ev-tema', tema);
    if (window.evModo) window.evModo.toque = tema === 'luz' ? toque : null;
    let nome = TEMAS[tema][0];
    if (tema === 'luz') nome = ilumina(); else { luz.textContent = ''; window.evModo?.manda?.(null); }
    if (!raiz.dataset.evModo) raiz.dataset.evModo = matchMedia('(prefers-color-scheme: dark)').matches ? 'noite' : 'dia';
    botao.firstChild.style.setProperty('--p', amostra(tema)); botao.firstChild.toggleAttribute('data-luz', tema === 'luz');
    botao.querySelector('small').textContent = nome;
    botao.setAttribute('aria-label', 'Tema de cor: ' + nome);
    for (const b of lista.children) { const s = b.dataset.id === tema; b.setAttribute('aria-checked', String(s)); b.tabIndex = s ? 0 : -1; }
  }
  function escolhe(id) { tema = id; try { evCofre.setItem(CHAVE, id); } catch { /* vale so nesta pagina */ } aplica(); }
  botao.addEventListener('click', e => {
    e.stopPropagation();                         /* nao solta nem fixa a sidebar */
    if (!vidro.hasAttribute('data-aberta')) vidro.querySelector('.abrir').click();
    abre(!aberta);
  });
  lista.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (b) escolhe(b.dataset.id); });
  lista.addEventListener('keydown', e => {
    const passo = {ArrowRight: 1, ArrowDown: 2, ArrowLeft: -1, ArrowUp: -2}[e.key];
    if (!passo) return;
    e.preventDefault(); const l = [...lista.children], b = l[(l.indexOf(vidro.getRootNode().activeElement) + passo + l.length) % l.length]; escolhe(b.dataset.id); b.focus();
  });
  new MutationObserver(() => { if (aberta && !vidro.hasAttribute('data-aberta')) abre(false); }).observe(vidro, {attributes: true, attributeFilter: ['data-aberta']});
  addEventListener('storage', e => { if (e.key === evCofre.nome(CHAVE) || e.key === evCofre.nome(MAO)) { le(); leMao(); aplica(); } });
  const confere = () => { if (tema === 'luz' && !doc.hidden) aplica(); };
  setInterval(confere, 60000); doc.addEventListener('visibilitychange', confere);
  addEventListener('pageshow', e => { if (e.persisted) { le(); aplica(); } });
  abre(false); aplica();
})();
