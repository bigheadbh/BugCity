/* =========================================================
   BugCity – lógica do aplicativo
   ITEC Scholars · Desafio 3

   Os dados ficam salvos no localStorage do navegador.
   Não existe servidor (ainda!): cada aparelho vê apenas
   os próprios check-ins e os exemplos gerados.
   ========================================================= */

const STORAGE_CHECKINS = 'bugcity_checkins';
const STORAGE_USUARIO = 'bugcity_usuario';
const RAIO_KM = 5;
const POSICAO_PADRAO = { lat: -15.7939, lng: -47.8828 }; // Brasília

let mapa;
let camadaMarcadores;
let marcadorUsuario;
let posicaoAtual = null;
let checkins = [];
let usuario = null;
let fotoBase64 = null;

const STORAGE_TEMA = 'bugcity_tema';
const TEMA_PADRAO = { itec: '#FFFFFF', scholars: '#FFFFFF' };

/* ---------- Armazenamento ---------- */

function carregarDados() {
  checkins = JSON.parse(localStorage.getItem(STORAGE_CHECKINS)) || [];
  usuario = JSON.parse(localStorage.getItem(STORAGE_USUARIO)) || {
    nome: 'Sensor anônimo',
    pontos: 0,
    checkins: 0,
    fotos: 0,
    confirmacoes: 0,
    porCategoria: {},
    conquistas: []
  };
}

function salvarDados() {
  try {
    localStorage.setItem(STORAGE_CHECKINS, JSON.stringify(checkins));
    localStorage.setItem(STORAGE_USUARIO, JSON.stringify(usuario));
  } catch (erro) {
    console.log('Erro ao salvar', erro);
  }
}

/* ---------- Utilidades ---------- */

function buscarCategoria(id) {
  return CATEGORIAS.find(c => c.id === id);
}

function buscarGrupo(id) {
  return GRUPOS.find(g => g.id === id);
}

// Ícone da categoria: círculo com a cor do grupo + emoji
function htmlIcone(cat, classe = 'icone-cat') {
  return `<span class="${classe}" style="background:${buscarGrupo(cat.grupo).cor}">${cat.emoji}</span>`;
}

function textoMedicao(c) {
  const cat = buscarCategoria(c.categoria);
  if (!cat.medicao || !c.valor) return '';
  return cat.medicao.unidade ? `${c.valor} ${cat.medicao.unidade}` : c.valor;
}

// Distância entre dois pontos (fórmula de Haversine), em km
function distanciaKm(a, b) {
  const R = 6371;
  const dLat = (b.lat - a.lat) * Math.PI / 180;
  const dLng = (b.lng - a.lng) * Math.PI / 180;
  const x = Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

function posicaoUsada() {
  return posicaoAtual || POSICAO_PADRAO;
}

function mostrarToast(texto) {
  const toast = document.getElementById('toast');
  toast.textContent = texto;
  toast.classList.add('visivel');
  setTimeout(() => toast.classList.remove('visivel'), 2500);
}

function corPorValor(v) {
  if (v >= 70) return '#2E7D32';
  if (v >= 40) return '#F9A825';
  return '#C62828';
}

/* ---------- Geolocalização ---------- */

function obterPosicao() {
  return new Promise(resolve => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      erro => {
        console.warn('Sem GPS, usando posição padrão', erro);
        resolve(null);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

/* ---------- Mapa ---------- */

function iniciarMapa(centro) {
  mapa = L.map('mapa', { zoomControl: false }).setView([centro.lat, centro.lng], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(mapa);
  camadaMarcadores = L.layerGroup().addTo(mapa);
}

function criarIcone(categoria) {
  return L.divIcon({
    className: 'marcador',
    html: htmlIcone(categoria),
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -16]
  });
}

function renderMapa() {
  camadaMarcadores.clearLayers();
  checkins.forEach(c => {
    const cat = buscarCategoria(c.categoria);
    const foto = c.foto ? `<img src="${c.foto}" class="popup-foto">` : '';
    const medicao = textoMedicao(c) ? `<b>📏 ${textoMedicao(c)}</b><br>` : '';
    L.marker([c.lat, c.lng], { icon: criarIcone(cat) })
      .bindPopup(`
        <strong>${cat.nome}</strong><br>
        ${medicao}
        ${c.descricao}<br>
        ${foto}
        <small>por ${c.autor} · ${c.confirmacoes} confirmações</small>
      `)
      .addTo(camadaMarcadores);
  });
}

function atualizarMarcadorUsuario() {
  const p = posicaoUsada();
  if (marcadorUsuario) {
    marcadorUsuario.setLatLng([p.lat, p.lng]);
  } else {
    marcadorUsuario = L.circleMarker([p.lat, p.lng], {
      radius: 9, color: '#fff', weight: 3, fillColor: '#1F7FCC', fillOpacity: 1
    }).addTo(mapa).bindPopup('Você está aqui');
  }
}

/* ---------- Lista ---------- */

function preencherSelects() {
  const filtro = document.getElementById('filtroCategoria');
  const campo = document.getElementById('campoCategoria');
  GRUPOS.forEach(grupo => {
    const opcoes = CATEGORIAS
      .filter(cat => cat.grupo === grupo.id)
      .map(cat => `<option value="${cat.id}">${cat.emoji} ${cat.nome}</option>`)
      .join('');
    const html = `<optgroup label="${grupo.nome}">${opcoes}</optgroup>`;
    filtro.insertAdjacentHTML('beforeend', html);
    campo.insertAdjacentHTML('beforeend', html);
  });
}

// Mostra o campo extra quando a categoria é uma medição
function atualizarCampoMedicao() {
  const cat = buscarCategoria(document.getElementById('campoCategoria').value);
  const area = document.getElementById('areaMedicao');
  if (!cat.medicao) {
    area.innerHTML = '';
    return;
  }
  if (cat.medicao.tipo === 'numero') {
    area.innerHTML = `
      <label>${cat.medicao.rotulo}</label>
      <input type="number" id="campoValor" placeholder="Ex.: 34">`;
  } else {
    area.innerHTML = `
      <label>${cat.medicao.rotulo}</label>
      <select id="campoValor">
        ${cat.medicao.opcoes.map(o => `<option>${o}</option>`).join('')}
      </select>`;
  }
}

function renderLista() {
  const lista = document.getElementById('listaCheckins');
  const filtro = document.getElementById('filtroCategoria').value;
  const aqui = posicaoUsada();

  const proximos = checkins
    .map(c => ({ ...c, distancia: distanciaKm(aqui, c) }))
    .filter(c => c.distancia <= RAIO_KM)
    .filter(c => filtro === 'todas' || c.categoria === filtro)
    .sort((a, b) => a.distancia - b.distancia);

  if (proximos.length === 0) {
    lista.innerHTML = '<li class="vazio">Nenhum problema encontrado por aqui.</li>';
    return;
  }

  const coresGravidade = { 1: '#F9A825', 2: '#EF6C00', 3: '#C62828' };

  lista.innerHTML = proximos.map(c => {
    const cat = buscarCategoria(c.categoria);
    return `
      <li class="item">
        ${htmlIcone(cat, 'icone-cat item-icone')}
        <div class="item-texto">
          <div class="item-titulo">
            <span class="ponto-gravidade" style="background:${coresGravidade[c.gravidade]}"></span>
            ${cat.nome}
          </div>
          ${textoMedicao(c) ? `<p class="item-medicao">📏 ${textoMedicao(c)}</p>` : ''}
          <p>${c.descricao}</p>
          <small>${c.distancia.toFixed(2)} km · ${c.data} · ${c.autor}</small>
          ${c.foto ? `<img src="${c.foto}" class="item-foto">` : ''}
        </div>
        <button class="btn-confirmar" data-id="${c.id}">👍 ${c.confirmacoes}</button>
      </li>`;
  }).join('');
}

function confirmarCheckin(id) {
  const c = checkins.find(item => item.id === id);
  if (!c) return;
  c.confirmacoes++;
  usuario.confirmacoes++;
  usuario.pontos += 2;
  verificarConquistas();
  salvarDados();
  renderLista();
  renderMapa();
  atualizarPerfil();
  mostrarToast('Bug confirmado! +2 XP');
}

/* ---------- Índice "SimCity" do bairro ---------- */

// Cria as mini-barras do painel a partir da lista INDICADORES
function montarIndicadores() {
  document.getElementById('indicadores').innerHTML = INDICADORES.map(ind => `
    <div class="indicador">
      <span>${ind.emoji} ${ind.nome}</span>
      <div class="mini-barra"><div id="ind-${ind.id}"></div></div>
    </div>`).join('');
}

function atualizarIndice() {
  const aqui = posicaoUsada();
  const soma = {};
  INDICADORES.forEach(ind => { soma[ind.id] = 0; });

  checkins
    .filter(c => distanciaKm(aqui, c) <= RAIO_KM)
    .forEach(c => {
      const imp = buscarCategoria(c.categoria).impacto;
      Object.keys(soma).forEach(k => { soma[k] += (imp[k] || 0) * c.gravidade; });
    });

  const valores = {};
  Object.keys(soma).forEach(k => { valores[k] = Math.min(100, Math.max(0, 100 - soma[k])); });
  const geral = Math.round(
    Object.values(valores).reduce((a, b) => a + b, 0) / INDICADORES.length
  );

  document.getElementById('indiceGeral').textContent = geral + '%';
  const barra = document.getElementById('barraGeral');
  barra.style.width = geral + '%';
  barra.style.background = corPorValor(geral);

  Object.keys(valores).forEach(k => {
    const el = document.getElementById('ind-' + k);
    el.style.width = valores[k] + '%';
    el.style.background = corPorValor(valores[k]);
  });

  // Notícia sobre o pior indicador
  const pior = Object.keys(valores).sort((a, b) => valores[a] - valores[b])[0];
  document.getElementById('noticia').textContent =
    valores[pior] < 70 ? NOTICIAS[pior] : NOTICIAS.ok;
}

/* ---------- Perfil e gamificação ---------- */

function nivelAtual(pontos) {
  let idx = 0;
  NIVEIS.forEach((n, i) => { if (pontos >= n.min) idx = i; });
  return idx;
}

function atualizarPerfil() {
  const idx = nivelAtual(usuario.pontos);
  const atual = NIVEIS[idx];
  const proximo = NIVEIS[idx + 1];
  const pct = (usuario.pontos - atual.min) / (proximo.min - atual.min) * 100;

  document.getElementById('pontosTopo').textContent = usuario.pontos + ' XP';
  document.getElementById('pontosPerfil').textContent = usuario.pontos + ' XP';
  document.getElementById('nivelUsuario').textContent = atual.nome;
  document.getElementById('barraNivel').style.width = pct + '%';
  document.getElementById('proximoNivel').textContent =
    `Faltam ${proximo.min - usuario.pontos} XP para ${proximo.nome}`;
  document.getElementById('nomeUsuario').value = usuario.nome;

  document.getElementById('statCheckins').textContent = usuario.checkins;
  document.getElementById('statFotos').textContent = usuario.fotos;
  document.getElementById('statConfirmacoes').textContent = usuario.confirmacoes;

  document.getElementById('listaConquistas').innerHTML = CONQUISTAS.map(c => {
    const ganhou = usuario.conquistas.includes(c.id);
    return `
      <div class="conquista ${ganhou ? 'ganha' : ''}">
        <span class="emoji">${c.emoji}</span>
        <b>${c.nome}</b>
        <small>${c.descricao}</small>
      </div>`;
  }).join('');
}

function verificarConquistas() {
  CONQUISTAS.forEach(c => {
    if (!usuario.conquistas.includes(c.id) && c.teste(usuario)) {
      usuario.conquistas.push(c.id);
      setTimeout(() => mostrarToast(`🏆 Achievement unlocked: ${c.nome}!`), 2600);
    }
  });
}

/* ---------- Novo check-in ---------- */

function abrirModal() {
  document.getElementById('modalCheckin').classList.add('aberto');
  document.getElementById('localInfo').textContent = posicaoAtual
    ? `Usando sua localização atual (${posicaoAtual.lat.toFixed(4)}, ${posicaoAtual.lng.toFixed(4)})`
    : 'Usando sua localização atual';
}

function fecharModal() {
  document.getElementById('modalCheckin').classList.remove('aberto');
}

function lerFoto(evento) {
  const arquivo = evento.target.files[0];
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = () => {
    fotoBase64 = leitor.result;
    const preview = document.getElementById('previewFoto');
    preview.src = fotoBase64;
    preview.hidden = false;
  };
  leitor.readAsDataURL(arquivo);
}

function enviarCheckin(evento) {
  evento.preventDefault();

  const categoria = document.getElementById('campoCategoria').value;
  const gravidade = Number(document.querySelector('input[name="gravidade"]:checked').value);
  const descricao = document.getElementById('campoDescricao').value;
  const campoValor = document.getElementById('campoValor');
  const valor = campoValor ? campoValor.value : null;
  const p = posicaoUsada();

  const novo = {
    id: Date.now(),
    categoria,
    gravidade,
    descricao,
    valor,
    foto: fotoBase64,
    lat: p.lat,
    lng: p.lng,
    data: new Date().toISOString(),
    autor: usuario.nome,
    confirmacoes: 0
  };

  checkins.push(novo);

  // Pontuação
  let ganhos = 10;
  if (fotoBase64) {
    ganhos += 5;
    usuario.fotos++;
  }
  usuario.pontos += ganhos;
  usuario.checkins++;
  usuario.porCategoria[categoria] = (usuario.porCategoria[categoria] || 0) + 1;

  verificarConquistas();
  salvarDados();

  // Limpa o formulário
  document.getElementById('formCheckin').reset();
  document.getElementById('previewFoto').hidden = true;
  fotoBase64 = null;
  atualizarCampoMedicao();

  fecharModal();
  renderMapa();
  renderLista();
  atualizarPerfil();
  mostrarToast(`Check-in enviado! +${ganhos} XP`);
}

/* ---------- Exemplos iniciais ---------- */

function gerarExemplos(centro) {
  checkins = EXEMPLOS.map((e, i) => ({
    id: Date.now() + i,
    categoria: e.categoria,
    gravidade: e.gravidade,
    descricao: e.descricao,
    valor: e.valor || null,
    foto: null,
    lat: centro.lat + e.dLat,
    lng: centro.lng + e.dLng,
    data: new Date(Date.now() - (i + 1) * 3600000).toISOString(),
    autor: e.autor,
    confirmacoes: Math.floor(Math.random() * 6)
  }));
  salvarDados();
}

/* ---------- Cores da logo ---------- */

function carregarTema() {
  return JSON.parse(localStorage.getItem(STORAGE_TEMA)) || { ...TEMA_PADRAO };
}

function aplicarTema(tema) {
  const raiz = document.documentElement.style;
  raiz.setProperty('--cor-logo-itec', tema.itec);
  raiz.setProperty('--cor-logo-scholars', tema.scholars);
  document.getElementById('corItec').value = tema.itec;
  document.getElementById('corScholars').value = tema.scholars;
}

function salvarTema() {
  const tema = {
    itec: document.getElementById('corItec').value,
    scholars: document.getElementById('corScholars').value
  };
  localStorage.setItem(STORAGE_TEMA, JSON.stringify(tema));
  aplicarTema(tema);
}

/* ---------- Navegação ---------- */

function trocarTela(idTela) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.querySelectorAll('.nav-btn[data-tela]').forEach(b => b.classList.remove('ativo'));
  document.getElementById(idTela).classList.add('ativa');
  document.querySelector(`.nav-btn[data-tela="${idTela}"]`).classList.add('ativo');
  if (idTela === 'tela-mapa') {
    setTimeout(() => mapa.invalidateSize(), 50);
  }
}

function registrarEventos() {
  document.querySelectorAll('.nav-btn[data-tela]').forEach(btn => {
    btn.addEventListener('click', () => trocarTela(btn.dataset.tela));
  });

  document.getElementById('btnNovo').addEventListener('click', abrirModal);
  document.getElementById('btnFecharModal').addEventListener('click', fecharModal);
  document.getElementById('formCheckin').addEventListener('submit', enviarCheckin);
  document.getElementById('campoFoto').addEventListener('change', lerFoto);
  document.getElementById('filtroCategoria').addEventListener('change', renderLista);
  document.getElementById('campoCategoria').addEventListener('change', atualizarCampoMedicao);

  document.getElementById('corItec').addEventListener('input', salvarTema);
  document.getElementById('corScholars').addEventListener('input', salvarTema);
  document.getElementById('btnRestaurarCores').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_TEMA);
    aplicarTema({ ...TEMA_PADRAO });
  });

  document.getElementById('btnCentralizar').addEventListener('click', () => {
    const p = posicaoUsada();
    mapa.setView([p.lat, p.lng], 16);
  });

  document.getElementById('listaCheckins').addEventListener('click', e => {
    const botao = e.target.closest('.btn-confirmar');
    if (botao) confirmarCheckin(Number(botao.dataset.id));
  });

  document.getElementById('nomeUsuario').addEventListener('change', e => {
    usuario.nome = e.target.value;
    salvarDados();
  });
}

/* ---------- Início ---------- */

async function iniciar() {
  carregarDados();
  aplicarTema(carregarTema());
  preencherSelects();
  montarIndicadores();
  registrarEventos();
  iniciarMapa(POSICAO_PADRAO);
  setTimeout(() => document.getElementById('abertura').classList.add('sumir'), 1400);

  posicaoAtual = await obterPosicao();
  const centro = posicaoUsada();
  mapa.setView([centro.lat, centro.lng], 15);
  atualizarMarcadorUsuario();

  if (checkins.length === 0) {
    gerarExemplos(centro);
  }

  renderMapa();
  renderLista();
  atualizarIndice();
  atualizarPerfil();
}

document.addEventListener('DOMContentLoaded', iniciar);
