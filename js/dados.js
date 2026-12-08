/* =========================================================
   BugCity – dados fixos do jogo
   ITEC Scholars · Desafio 3

   Quer criar um indicador ou uma categoria nova?
   É só acrescentar um item nas listas abaixo.
   ========================================================= */

// Indicadores do painel "Saúde do bairro" (100 = ótimo, 0 = crítico)
const INDICADORES = [
  { id: 'limpeza',  nome: 'Limpeza',   emoji: '🧹' },
  { id: 'dengue',   nome: 'Dengue',    emoji: '🦟' },
  { id: 'calor',    nome: 'Calor',     emoji: '🌡️' },
  { id: 'verde',    nome: 'Verde',     emoji: '🌳' },
  { id: 'drenagem', nome: 'Drenagem',  emoji: '🌊' },
  { id: 'encostas', nome: 'Encostas',  emoji: '⛰️' },
  { id: 'ar',       nome: 'Ar',        emoji: '🌫️' },
  { id: 'hidrica',  nome: 'Água',      emoji: '🚰' }
];

// Grupos de check-in (cada grupo tem uma cor no mapa)
const GRUPOS = [
  { id: 'saneamento', nome: 'Lixo e saneamento',     cor: '#6D4C41' },
  { id: 'calor',      nome: 'Calor extremo',         cor: '#EF6C00' },
  { id: 'chuva',      nome: 'Chuva e alagamento',    cor: '#0277BD' },
  { id: 'encostas',   nome: 'Encostas e estruturas', cor: '#5D4037' },
  { id: 'seca',       nome: 'Seca e água',           cor: '#F9A825' },
  { id: 'ar',         nome: 'Ar e queimadas',        cor: '#B71C1C' },
  { id: 'verde',      nome: 'Vegetação',             cor: '#2E7D32' },
  { id: 'infra',      nome: 'Infraestrutura',        cor: '#455A64' },
  { id: 'positivo',   nome: '✅ Coisas boas (adaptação)', cor: '#00A884' },
  { id: 'medicao',    nome: '📏 Medições',           cor: '#5E35B1' }
];

// Categorias de check-in.
// "impacto": quanto cada check-in derruba (valor positivo) ou melhora
// (valor negativo) cada indicador. O valor é multiplicado pela gravidade.
// "medicao": campo extra que aparece no formulário.
const CATEGORIAS = [
  // --- Lixo e saneamento ---
  { id: 'bueiro',  grupo: 'saneamento', emoji: '🕳️', nome: 'Lixo em bueiro',               impacto: { limpeza: 6, dengue: 4, drenagem: 6 } },
  { id: 'lixo',    grupo: 'saneamento', emoji: '🗑️', nome: 'Lixo / entulho na rua',        impacto: { limpeza: 8, dengue: 3 } },
  { id: 'lote',    grupo: 'saneamento', emoji: '🌾', nome: 'Lote vago abandonado',         impacto: { limpeza: 5, dengue: 6 } },
  { id: 'agua',    grupo: 'saneamento', emoji: '💧', nome: 'Água parada (foco de dengue)', impacto: { dengue: 10 } },
  { id: 'esgoto',  grupo: 'saneamento', emoji: '🤢', nome: 'Esgoto a céu aberto',          impacto: { limpeza: 6, dengue: 4, hidrica: 3 } },
  { id: 'pragas',  grupo: 'saneamento', emoji: '🐀', nome: 'Ratos, escorpiões ou baratas', impacto: { limpeza: 5 } },

  // --- Calor extremo ---
  { id: 'semsombra',   grupo: 'calor', emoji: '☀️', nome: 'Rua sem árvores / ilha de calor',  impacto: { calor: 8, verde: 4 } },
  { id: 'onibus',      grupo: 'calor', emoji: '🚏', nome: 'Ponto de ônibus sem cobertura',    impacto: { calor: 5 } },
  { id: 'salaquente',  grupo: 'calor', emoji: '🏫', nome: 'Sala de aula sem ventilação',      impacto: { calor: 6 } },
  { id: 'exposto',     grupo: 'calor', emoji: '🥵', nome: 'Pessoa ou animal exposto ao calor', impacto: { calor: 7 } },

  // --- Chuva e alagamento ---
  { id: 'alagamento', grupo: 'chuva', emoji: '🌊', nome: 'Ponto de alagamento',              impacto: { drenagem: 9, dengue: 2 } },
  { id: 'corrego',    grupo: 'chuva', emoji: '🏞️', nome: 'Córrego assoreado ou com lixo',    impacto: { drenagem: 7, limpeza: 3 } },
  { id: 'cratera',    grupo: 'chuva', emoji: '🚧', nome: 'Cratera ou erosão após chuva',     impacto: { drenagem: 5, encostas: 3 } },
  { id: 'bocalobo',   grupo: 'chuva', emoji: '🔩', nome: 'Boca de lobo quebrada',            impacto: { drenagem: 6 } },

  // --- Encostas e estruturas ---
  { id: 'trinca',      grupo: 'encostas', emoji: '🧱', nome: 'Trinca nova em muro ou casa',      impacto: { encostas: 8 } },
  { id: 'barranco',    grupo: 'encostas', emoji: '⛰️', nome: 'Encosta sem vegetação / barranco cortado', impacto: { encostas: 9, verde: 2 } },
  { id: 'aguaencosta', grupo: 'encostas', emoji: '💦', nome: 'Água minando da encosta',          impacto: { encostas: 7 } },
  { id: 'arvorerisco', grupo: 'encostas', emoji: '🌲', nome: 'Árvore ou poste com risco de queda', impacto: { encostas: 4 } },

  // --- Seca e água ---
  { id: 'faltaagua', grupo: 'seca', emoji: '🚱', nome: 'Falta d’água / racionamento',     impacto: { hidrica: 9 } },
  { id: 'vazamento', grupo: 'seca', emoji: '🚿', nome: 'Vazamento na rede de água',       impacto: { hidrica: 6 } },
  { id: 'nascente',  grupo: 'seca', emoji: '🏜️', nome: 'Nascente ou córrego secando',     impacto: { hidrica: 7, verde: 3 } },
  { id: 'matoseco',  grupo: 'seca', emoji: '🍂', nome: 'Mato seco com risco de incêndio', impacto: { ar: 3, verde: 2 } },

  // --- Ar e queimadas ---
  { id: 'queimada',  grupo: 'ar', emoji: '🔥', nome: 'Queimada / fumaça',           impacto: { ar: 9, verde: 5, calor: 3 } },
  { id: 'queimalixo', grupo: 'ar', emoji: '🗑️', nome: 'Queima de lixo',             impacto: { ar: 7, limpeza: 3 } },
  { id: 'poeira',    grupo: 'ar', emoji: '🏗️', nome: 'Poeira de obra ou rua de terra', impacto: { ar: 5 } },

  // --- Vegetação ---
  { id: 'arvore', grupo: 'verde', emoji: '🪓', nome: 'Corte ilegal de árvore', impacto: { verde: 10, calor: 4 } },
  { id: 'praca',  grupo: 'verde', emoji: '🥀', nome: 'Praça ou área verde abandonada', impacto: { verde: 5, limpeza: 2 } },

  // --- Infraestrutura ---
  { id: 'fio',     grupo: 'infra', emoji: '⚡', nome: 'Fio ou poste caído',           impacto: { encostas: 3 } },
  { id: 'energia', grupo: 'infra', emoji: '🔌', nome: 'Falta de energia',             impacto: { calor: 4 } },
  { id: 'telhado', grupo: 'infra', emoji: '🏚️', nome: 'Destelhamento após temporal', impacto: { encostas: 3 } },

  // --- Coisas boas (melhoram os indicadores) ---
  { id: 'plantio',     grupo: 'positivo', emoji: '🌱', nome: 'Árvore nova plantada',              impacto: { verde: -6, calor: -3 } },
  { id: 'bebedouro',   grupo: 'positivo', emoji: '🚰', nome: 'Bebedouro público funcionando',     impacto: { calor: -4, hidrica: -2 } },
  { id: 'sombra',      grupo: 'positivo', emoji: '⛱️', nome: 'Local com boa sombra / abrigo do calor', impacto: { calor: -5 } },
  { id: 'jardimchuva', grupo: 'positivo', emoji: '🌧️', nome: 'Jardim de chuva / área permeável', impacto: { drenagem: -5, verde: -2 } },
  { id: 'horta',       grupo: 'positivo', emoji: '🥬', nome: 'Horta comunitária',                 impacto: { verde: -4 } },
  { id: 'mutirao',     grupo: 'positivo', emoji: '🧤', nome: 'Mutirão de limpeza',                impacto: { limpeza: -8, dengue: -4 } },

  // --- Medições (o aluno vira um sensor de verdade!) ---
  { id: 'temperatura', grupo: 'medicao', emoji: '🌡️', nome: 'Medição de temperatura', impacto: {},
    medicao: { tipo: 'numero', rotulo: 'Temperatura medida (°C)', unidade: '°C' } },
  { id: 'nivelagua',   grupo: 'medicao', emoji: '📏', nome: 'Nível da água na rua', impacto: { drenagem: 3 },
    medicao: { tipo: 'opcoes', rotulo: 'Até onde a água chega?', opcoes: ['Até o tornozelo', 'Até o joelho', 'Até a cintura ou mais'] } },
  { id: 'chuva',       grupo: 'medicao', emoji: '☔', nome: 'Intensidade da chuva agora', impacto: {},
    medicao: { tipo: 'opcoes', rotulo: 'Como está a chuva?', opcoes: ['Garoa', 'Moderada', 'Forte', 'Muito forte com vento'] } }
];

// Níveis do jogador (pontos mínimos para alcançar cada um)
const NIVEIS = [
  { nome: 'Noob do Bairro',       min: 0 },
  { nome: 'Bug Hunter',           min: 30 },
  { nome: 'Debugger Urbano',      min: 100 },
  { nome: 'Dev Sênior da Cidade', min: 250 },
  { nome: 'sudo Prefeito',        min: 500 }
];

// Soma quantos check-ins o usuário fez em um grupo
function contarGrupo(u, grupo) {
  return CATEGORIAS
    .filter(c => c.grupo === grupo)
    .reduce((total, c) => total + (u.porCategoria[c.id] || 0), 0);
}

// Conquistas (badges). "teste" recebe o objeto do usuário.
const CONQUISTAS = [
  { id: 'primeiro',   nome: 'Hello, World!',     emoji: '👋', descricao: 'Faça seu primeiro check-in',
    teste: u => u.checkins >= 1 },
  { id: 'fotografo',  nome: 'Screenshot Master', emoji: '📸', descricao: 'Envie 5 check-ins com foto',
    teste: u => u.fotos >= 5 },
  { id: 'dengue',     nome: 'Antivírus da Dengue', emoji: '🦟', descricao: '3 check-ins de água parada, bueiro ou lote',
    teste: u => (u.porCategoria.agua || 0) + (u.porCategoria.bueiro || 0) + (u.porCategoria.lote || 0) >= 3 },
  { id: 'verde',      nome: 'Druida Urbano',     emoji: '🌳', descricao: '2 check-ins sobre árvores ou ilhas de calor',
    teste: u => (u.porCategoria.arvore || 0) + (u.porCategoria.semsombra || 0) >= 2 },
  { id: 'chuva',      nome: 'Modo Submarino',    emoji: '🌊', descricao: '3 check-ins de chuva e alagamento',
    teste: u => contarGrupo(u, 'chuva') >= 3 },
  { id: 'resiliencia', nome: 'Patch de Resiliência', emoji: '🩹', descricao: '3 check-ins de coisas boas',
    teste: u => contarGrupo(u, 'positivo') >= 3 },
  { id: 'cientista',  nome: 'Data Scientist',    emoji: '🔬', descricao: 'Faça 5 medições',
    teste: u => contarGrupo(u, 'medicao') >= 5 },
  { id: 'colaborador', nome: 'Code Reviewer',    emoji: '🤝', descricao: 'Confirme 10 check-ins de outras pessoas',
    teste: u => u.confirmacoes >= 10 }
];

// Mensagens do "log da cidade" (estilo SimCity) para o pior indicador
const NOTICIAS = {
  limpeza:  '> Moradores reclamam do lixo acumulado nas calçadas!',
  dengue:   '> Agentes de saúde alertam: risco de surto de dengue no bairro!',
  calor:    '> Onda de calor: faltam sombras e as ruas estão escaldantes!',
  verde:    '> Ambientalistas denunciam perda de árvores na região!',
  drenagem: '> Bueiros entupidos: próxima chuva forte pode alagar o bairro!',
  encostas: '> Defesa Civil monitora encostas com sinais de risco!',
  ar:       '> Fumaça e poeira pioram a qualidade do ar no bairro!',
  hidrica:  '> Torneiras secas: moradores enfrentam falta d’água!',
  ok:       '> Bairro tranquilo hoje. Continue de olho, sensor!'
};

// Check-ins de exemplo. As posições são DESLOCAMENTOS (em graus)
// a partir da localização do usuário, para que sempre apareçam por perto.
const EXEMPLOS = [
  { categoria: 'agua',        gravidade: 3, descricao: 'Pneus velhos acumulando água da chuva no terreno.', dLat: 0.004,  dLng: -0.003, autor: 'Ana' },
  { categoria: 'bueiro',      gravidade: 2, descricao: 'Bueiro entupido com garrafas PET na esquina.',      dLat: -0.002, dLng: 0.005,  autor: 'Lucas' },
  { categoria: 'lote',        gravidade: 2, descricao: 'Mato alto e entulho, cheiro forte.',                dLat: 0.008,  dLng: 0.006,  autor: 'Beatriz' },
  { categoria: 'arvore',      gravidade: 3, descricao: 'Duas árvores cortadas sem placa de autorização.',  dLat: -0.006, dLng: -0.007, autor: 'Pedro' },
  { categoria: 'semsombra',   gravidade: 1, descricao: 'Rua inteira sem nenhuma árvore, muito quente.',    dLat: 0.001,  dLng: 0.009,  autor: 'Júlia' },
  { categoria: 'lixo',        gravidade: 2, descricao: 'Sacos de lixo rasgados na calçada.',                dLat: -0.009, dLng: 0.002,  autor: 'Rafael' },
  { categoria: 'trinca',      gravidade: 2, descricao: 'Rachadura nova no muro de arrimo depois da chuva.', dLat: 0.006,  dLng: -0.008, autor: 'Carla' },
  { categoria: 'alagamento',  gravidade: 3, descricao: 'Sempre alaga quando chove forte, carros ilhados.',  dLat: -0.004, dLng: -0.002, autor: 'Diego' },
  { categoria: 'plantio',     gravidade: 2, descricao: 'Turma do 9º ano plantou 4 ipês na praça!',          dLat: 0.003,  dLng: 0.003,  autor: 'Marina' },
  { categoria: 'temperatura', gravidade: 1, descricao: 'Medido ao meio-dia no pátio, sem sombra.', valor: '38', dLat: -0.001, dLng: -0.005, autor: 'Gabriel' }
];
