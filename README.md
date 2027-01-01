# Dashboard Imóveis Marcus Béda

Dashboard oficial de imóveis, gerado pela fonte XML VivaReal do site Marcus Béda.

## Link atual

https://dashboard-imoveis-xml.vercel.app

## Fonte oficial

http://www.marcusbeda.com.br/feed/vivareal/yncz3b2guhkliqe9rx684t5fm78037_www.marcusbeda.com.br.xml

## Atualização automática

GitHub Actions agenda a atualização às 06h, 13h e 23h no horário de Goiânia.

## Regra operacional

Se está no XML/feed oficial, está disponível. Se sair do XML, sai do dashboard.

## Visual

O visual em vidro fica em `scripts/vidro/` (`gerar.py`, `pagina.html`, `estilo.css`, `app.js`, `menu.js`, `vercel.json`). `scripts/generate_dashboard.py` continua baixando o feed e gravando `sitecheck/`.

Para voltar ao visual anterior: tirar do Action a linha `python scripts/vidro/gerar.py ...` e rodar o Action. A versão de antes está na marca `visual-anterior-20270101`.
