#!/usr/bin/env python3
"""Gera o Dashboard de imóveis em vidro a partir do feed XML (VivaReal) do site.
   python3 gerar.py feed.xml PASTA               página para publicar, com as fotos do site
   python3 gerar.py feed.xml PASTA --previa f    prévia, com as fotos já reduzidas em PASTA/f (CODIGO-N.webp e medidas.json)
Só biblioteca padrão. Nada do que é interno vai para a página: ver limpa()."""
import datetime, html, json, pathlib, re, shutil, struct, sys, urllib.request, xml.etree.ElementTree as ET
AQUI = pathlib.Path(__file__).resolve().parent
FONE = '5562981162705'
NS = {'v': 'http://www.vivareal.com/schemas/1.0/VRSync'}
TIPO = {'Residential / Apartment': 'Apartamento', 'Residential / Home': 'Casa', 'Residential / Condo': 'Casa em Condomínio',
        'Residential / Sobrado': 'Sobrado', 'Residential / Land Lot': 'Lote'}

def t(el, nome):
    x = el.find('v:' + nome, NS) if el is not None else None
    return (x.text or '').strip() if x is not None and x.text else ''

def inteiro(x):
    try: return int(float(x))
    except ValueError: return 0

DONO = re.compile(r'\s*Propriet[áa]ri[oa]s?\s*:\s*[^.\n]{2,60}?(?=\s+C[óo]digo:|\s+CEP|\.|\n|$)\.?', re.I)
CONTATO = re.compile(r'creci|marcusbeda|\bfone\b|telefone|whats\s?app|e-?mail|^\W*(?:fale com |contato )?marcus b[eé]da|^site\b|www\.|emcaza im[óo]veis|agende sua visita!?$|^cep\b|^refer[êe]ncia:|^c[óo]digo:|^proximidades:\s*$|^corretor de im[óo]veis\W*$|\b9?\d{4}[-. ]?\d{4}$', re.I)
PRECO = re.compile(r'^\W*(?:valor|pre[çc]o)(?: de (?:venda|fechamento))?\W*(?:R\$)?\W*[\d.,]+(?:\s*mil)?\W*$', re.I)
# preco repetido no meio da frase (o preco do anuncio ja aparece em destaque) e dados de matricula do cartorio
REPETE = re.compile(r'(?:Valor|Pre[çc]o) (?:de venda|do im[óo]vel|de fechamento)\W*(?:R\$)?\W*\d[\d.,]*\d(?:\s*mil)?[.,]*\s*|,? correspondendo [àa] fra[çc][ãa]o ideal.*$|,? conforme matr[íi]cula.*$', re.I | re.M)
# no meio de um texto corrido: a assinatura do corretor vai do nome dele ate o endereco do site
ASSINA = re.compile(r'(?:Fale com |Contato )?\**Marcus B[eé]da\b.*?(?:(?:www\.\S+\s*)+|(?=Pontos Fortes)|$)', re.I | re.S)

def limpa(bruto):
    """Texto do anúncio em linhas, sem nome de proprietário, sem assinatura repetida e sem marcas de formatação."""
    s = html.unescape(html.unescape(bruto)).replace('#39;', "'")
    s = re.sub(r'<br\s*/?>', '\n', s, flags=re.I); s = re.sub(r'<[^>]+>', ' ', s)
    s = re.sub(r'\*{2,}(?=[A-ZÀ-Ú])', '\n', s); s = DONO.sub('', s); s = REPETE.sub('', s)
    fora = []
    for linha in re.split(r'\n|(?<=[.!;])\*\s|;\s*-\s|(?<=[a-zà-ú0-9²;])\s-\s(?=\d* ?[a-zà-ú])|(?<=[a-zà-ú)];)(?=[A-ZÁÉÍÓÚ\d])|(?<=[a-zà-ú)]{3}\.)(?=[A-ZÁÉÍÓÚ])|(?<=[a-zà-ú]: )\*\s|(?=Pontos Fortes:)|#{2,}', s):
        linha = ASSINA.sub('', linha)
        linha = re.sub(r'(?:\s*#\w+)+', '', linha)
        linha = re.sub(r'\*+', '', linha); linha = re.sub(r'\s+', ' ', linha).strip(' -•\t')
        if len(linha) < 3 or CONTATO.search(linha) or PRECO.match(linha): continue
        if linha not in fora: fora.append(linha)
    return fora

def le(caminho, previa=None):
    itens, avisos = [], []
    for l in ET.parse(caminho).getroot().iter('{%s}Listing' % NS['v']):
        d, lo, me = l.find('v:Details', NS), l.find('v:Location', NS), l.find('v:Media', NS)
        lid, link = t(l, 'ListingID'), t(l, 'DetailViewUrl')
        m = re.match(r'\s*(\d+)\s*i', lid, re.I); cod = m.group(1) + 'i' if m else (re.search(r'(\d+)$', lid) or [lid, lid])[1]
        midia = [(x.text or '').strip() for x in me.iter('{%s}Item' % NS['v'])] if me is not None else []
        foto = lambda u: re.search(r'\.(jpe?g|png|webp|gif)$', u.split('?')[0], re.I)
        video = next((u for u in midia if re.match(r'https://(www\.)?(youtu\.be|youtube\.com)/', u)), '')
        fotos = [(n, u) for n, u in enumerate(midia) if u and foto(u)]
        texto = limpa(t(d, 'Description'))
        im = dict(c=cod, id=(re.search(r'/imovel/(\d+)/', link) or [0, lid])[1], t=TIPO.get(t(d, 'PropertyType'), t(d, 'PropertyType').replace('Residential / ', '')),
                  b=t(lo, 'Neighborhood'), ci=t(lo, 'City'), e=t(lo, 'Address') + (', ' + t(lo, 'StreetNumber') if t(lo, 'StreetNumber') else ''), cep=t(lo, 'PostalCode'),
                  p=inteiro(t(d, 'ListPrice')), q=inteiro(t(d, 'Bedrooms')), s=inteiro(t(d, 'Suites')), w=inteiro(t(d, 'Bathrooms')), g=inteiro(t(d, 'Garage')),
                  a=inteiro(t(d, 'LivingArea')), l=inteiro(t(d, 'LotArea')), x=texto, u=link, n=len(fotos))
        if video: im['v'] = video
        tags = ' '.join(re.findall(r'#(\w{4,})', t(d, 'Description')))
        if tags: im['h'] = tags
        if previa:
            im['f'] = [f'{cod}-{n}.webp' for n, _ in fotos if f'{cod}-{n}' in previa][:3]
        else: im['f'] = [u for _, u in fotos]
        if not im['f']: avisos.append(f'{cod}: sem foto')
        if re.search(r'propriet[áa]ri[oa]\s*:', ' '.join(texto), re.I): sys.exit(f'{cod}: nome de proprietário ainda no texto')
        for v in re.findall(r'(?:venda|im[óo]vel|valor|fechamento)\W*(?:R\$)?\W*([\d.]{7,}),\d\d', html.unescape(t(d, 'Description')), re.I):
            v = inteiro(v.replace('.', ''))
            if v and v != im['p']: avisos.append(f"{cod}: preço do anúncio {im['p']}, no texto {v}")
        itens.append(im)
    rep = {i['c'] for i in itens if sum(j['c'] == i['c'] for j in itens) > 1}
    if rep: avisos.append(f'código repetido: {rep}')
    return itens, avisos

def medida(url):
    """Largura e altura de uma foto JPEG, PNG ou WebP, lendo só o começo do arquivo; (0, 0) se não der."""
    try:
        b = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Range': 'bytes=0-262143'}), timeout=15).read(262144)
        if b[:8] == b'\x89PNG\r\n\x1a\n': return struct.unpack('>II', b[16:24])
        if b[:4] == b'RIFF' and b[12:16] == b'VP8X': return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
        if b[:4] == b'RIFF' and b[12:16] == b'VP8 ': return tuple(x & 0x3fff for x in struct.unpack('<HH', b[26:30]))
        if b[:2] == b'\xff\xd8':
            p = 2
            while p < len(b) - 9:
                if b[p] != 0xff: p += 1; continue
                m = b[p + 1]
                if m == 0xff: p += 1; continue
                if 0xc0 <= m <= 0xcf and m not in (0xc4, 0xc8, 0xcc):
                    a, l = struct.unpack('>HH', b[p + 5:p + 9]); return l, a
                p += 2 + struct.unpack('>H', b[p + 2:p + 4])[0]
    except Exception: pass
    return 0, 0

def destaques(itens, quantos=6):
    """Os mais caros que têm foto boa para a tela grande, do maior para o menor preço: [[código, número da foto], ...]."""
    escolha, saida, vistos = json.loads((AQUI / 'destaques.json').read_text(encoding='utf-8')), [], 0
    for i in sorted(itens, key=lambda i: -i['p']):
        if len(saida) == quantos: break
        nomes, alvo = [u.split('?')[0].rsplit('/', 1)[-1] for u in i['f']], escolha.get(i['c'], '')
        if alvo is None: continue
        if alvo in nomes: saida.append([i['c'], nomes.index(alvo)]); continue
        if vistos == 12: break
        vistos += 1
        for n, u in enumerate(i['f'][:8]):
            l, a = medida(u)
            if l >= 1200 and l >= a * 1.2: saida.append([i['c'], n]); break
    return saida

def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; previa = '--previa' in sys.argv
    feed, saida = pathlib.Path(a[0]), pathlib.Path(a[1]); base = (a[2] + '/') if previa else ''
    medidas = json.loads((saida / a[2] / 'medidas.json').read_text()) if previa else None
    itens, avisos = le(feed, medidas)
    if len(itens) < 10: sys.exit(f'só {len(itens)} imóveis no feed: não publico')
    agora = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=3)
    dados = dict(base=base, em=agora.strftime('%d/%m/%Y às %Hh%M'), fone=FONE, previa=previa, destaque=[] if previa else destaques(itens), itens=itens)
    saida.mkdir(parents=True, exist_ok=True)
    (saida / 'dados.js').write_text('window.DADOS = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('"c":', '\n"c":').replace('{\n', '\n{') + ';\n', encoding='utf-8')
    pag = (AQUI / 'pagina.html').read_text(encoding='utf-8')
    pag = pag.replace('/*CSS*/', (AQUI / 'estilo.css').read_text(encoding='utf-8'))
    if previa: pag = re.sub(r'\s*<!--ar-->.*?<!--/ar-->', '', pag, flags=re.S)
    (saida / 'index.html').write_text(pag, encoding='utf-8')
    for f in ('app.js', 'menu.js'): shutil.copy(AQUI / f, saida / f)
    if not previa:
        (saida / 'manifest.webmanifest').write_text(json.dumps({'name': 'Dashboard Imóveis Marcus Béda', 'short_name': 'Imóveis', 'start_url': './', 'display': 'standalone', 'background_color': '#131b27', 'theme_color': '#131b27',
            'icons': [{'src': 'assets/logo-emcaza.jpg', 'sizes': '800x800', 'type': 'image/jpeg', 'purpose': 'any'}]}, ensure_ascii=False, indent=2), encoding='utf-8')
        (saida / 'sw.js').write_text("self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('fetch',e=>{});", encoding='utf-8')
        shutil.copy(AQUI / 'vercel.json', saida / 'vercel.json')
    print('destaque:', ', '.join(c for c, _ in dados['destaque']))
    print(len(itens), 'imóveis'); print('\n'.join(avisos))
if __name__ == '__main__': main()
