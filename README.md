# 🏙️ CidadeSensor — ITEC Scholars · Desafio 3

> **Seja um sensor da sua cidade.** Faça check-ins de problemas urbanos ligados aos extremos climáticos e ajude a manter o seu bairro saudável, como em um jogo de SimCity, mas na vida real.


## 🎯 Sobre o projeto

O **CidadeSensor** é um aplicativo web (feito para celular) em que cada estudante atua como um **sensor humano** da cidade. Usando o GPS, você registra o que está perto de você. São **mais de 40 tipos de check-in** em 10 grupos:

| Grupo | Exemplos |
|---|---|
| 🗑️ Lixo e saneamento | Lixo em bueiro, lote vago, água parada (dengue), esgoto, ratos e escorpiões |
| ☀️ Calor extremo | Rua sem árvores, ponto de ônibus sem cobertura, sala de aula sem ventilação |
| 🌊 Chuva e alagamento | Ponto de alagamento, córrego assoreado, cratera, boca de lobo quebrada |
| ⛰️ Encostas e estruturas | Trinca em muro, barranco cortado, água minando da encosta, árvore com risco de queda |
| 🏜️ Seca e água | Falta d'água, vazamento, nascente secando, mato seco |
| 🔥 Ar e queimadas | Queimada, queima de lixo, poeira de obra |
| 🌳 Vegetação | Corte ilegal de árvore, praça abandonada |
| ⚡ Infraestrutura | Fio caído, falta de energia, destelhamento |
| ✅ **Coisas boas** | Árvore plantada, bebedouro, sombra, jardim de chuva, horta, mutirão |
| 📏 **Medições** | Temperatura (°C), nível da água na rua, intensidade da chuva |

Cada problema **derruba** os indicadores do bairro, e cada coisa boa **melhora**. São 8 indicadores:

🧹 Limpeza · 🦟 Dengue · 🌡️ Calor · 🌳 Verde · 🌊 Drenagem · ⛰️ Encostas · 🌫️ Ar · 🚰 Água

Eles aparecem no painel superior, junto com um "jornal da cidade". Você ganha **pontos**, sobe de **nível** e desbloqueia **conquistas**.

## ✨ O que o app já faz

- 🗺️ Mapa com os check-ins próximos (Leaflet + OpenStreetMap)
- 📍 Localização pelo GPS do celular
- ➕ Novo check-in com categoria, gravidade, descrição e **foto**
- 📏 Check-ins de **medição** (você vira um sensor de verdade)
- ✅ Check-ins **positivos**, que melhoram o bairro
- 📋 Lista de problemas ordenada por distância, com filtro por categoria
- 👍 Confirmar problemas reportados por outras pessoas
- 📊 Painel "SimCity" com a saúde do bairro
- 🏆 Pontos, níveis e conquistas
- 🎨 Cores da logo ajustáveis (Perfil → Cores da logo, ou variáveis CSS)
- 💾 Dados salvos no navegador (`localStorage`)

## 🚀 Como rodar

O GPS do navegador só funciona em **HTTPS** ou em **localhost**. Então, em vez de abrir o `index.html` com dois cliques, use um servidor local:

```bash
# Opção 1 – Python
python -m http.server 8000
# acesse http://localhost:8000

# Opção 2 – Node
npx serve .
```

Ou use a extensão **Live Server** do VS Code.

**Para testar no celular:** publique no **GitHub Pages** (Settings → Pages → Branch `main`) e abra o link no celular. O GitHub Pages já usa HTTPS.

> Dica: no Chrome, as DevTools (F12 → ⋮ → More tools → **Sensors**) permitem simular outra localização GPS.

## 📁 Estrutura

```
├── index.html          # Estrutura das telas
├── manifest.json       # Configuração de app instalável (PWA)
├── css/
│   └── style.css       # Estilos (mobile first)
├── js/
│   ├── dados.js        # Indicadores, grupos, categorias, níveis, conquistas e exemplos
│   └── app.js          # Lógica: mapa, GPS, check-ins, pontuação
└── assets/
    ├── logo-itec.png      # Logo ITEC (branca, usada como máscara)
    ├── logo-scholars.png  # Logo Scholars (branca, usada como máscara)
    └── app-icon.svg       # Ícone do app
```

### ➕ Como criar uma categoria ou um indicador
Tudo fica em `js/dados.js`:
- **Nova categoria:** acrescente um item em `CATEGORIAS` com `id`, `grupo`, `emoji`, `nome` e `impacto`. Use valores positivos para problemas e negativos para coisas boas.
- **Novo indicador:** acrescente um item em `INDICADORES` e use o `id` dele no `impacto` das categorias. O painel se monta sozinho.
- **Nova medição:** use `medicao: { tipo: 'numero', rotulo, unidade }` ou `medicao: { tipo: 'opcoes', rotulo, opcoes: [...] }`.

### 🎨 Como mudar a cor da logo
As imagens da logo são brancas e funcionam como **máscara**: a cor vem das variáveis `--cor-logo-itec` e `--cor-logo-scholars`, no início do `css/style.css`. O usuário também pode trocar as cores na tela de **Perfil**.

---
Feito para o **ITEC Scholars – Desafio 3** 💙 Cuidar da cidade também é enfrentar a crise climática.
