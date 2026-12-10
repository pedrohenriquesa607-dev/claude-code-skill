import * as THREE from './three.module.min.js';

// ---------------------------------------------------------------
// Dados do convite. Troque aqui quando tiver as informações.
// ---------------------------------------------------------------
const CONFIG = {
  data: '11 de dezembro, sexta-feira',
  horario: '12h',
  local: 'Elvis',
  // Número para a tia Maura avisar que vai (só dígitos, com 55 e DDD).
  // Vazio = o botão "Avisar a turma" não aparece.
  whatsapp: '',
};

const PARADAS = [
  {
    id: 'inicio',
    kicker: 'Uma surpresa da turma do 9º ano',
    titulo: 'Tia Maura, preparamos uma <em>viagem</em> para você.',
    texto: [
      'Antes de tudo, a gente queria te dizer obrigado. E como um obrigado só não cabia, fizemos esta viagem: cada estrela guarda um pedaço do caminho que você fez ao nosso lado.',
      'Vá com calma, leia cada parada com carinho. No centro da galáxia tem um convite esperando por você.',
    ],
    botao: 'Começar a viagem',
  },
  {
    id: 'caminho',
    kicker: 'Parada 1',
    titulo: 'Desde pequenos até aqui.',
    texto: [
      'Você conheceu a gente quando ainda éramos pequenos: mochila quase maior que a gente, letra torta no caderno e um pouco de medo de errar.',
      'Você teve paciência com cada um, ano após ano, até chegarmos ao 9º ano. As estrelas deste caminho começam pequenas e vão ficando mais fortes. Foi assim que a gente cresceu: com você por perto.',
    ],
  },
  {
    id: 'agua',
    kicker: 'Parada 2 · Dia Mundial da Água',
    titulo: 'Cada data virava uma <em>festa</em> de aprender.',
    texto: [
      'Você nunca deixou uma data passar em branco. Ensaiava com a gente, organizava tudo, cuidava de cada detalhe e ficava do nosso lado na hora de apresentar.',
      'Mesmo naquele tempo difícil, de máscara e distância, você fez a escola continuar sendo um lugar de alegria. Por trás da máscara, dava para ver o seu sorriso orgulhoso da gente.',
    ],
    foto: 'fotos/agua.jpg',
  },
  {
    id: 'livro',
    kicker: 'Parada 3 · Dia Nacional do Livro',
    titulo: 'Com você, um livro também era uma <em>viagem</em>.',
    texto: [
      'Foi com você que muitos de nós descobriram que um livro também é uma viagem. Você lia com a gente, contava histórias e fazia cada página parecer um mundo novo.',
      'Talvez por isso esta homenagem seja uma viagem pela galáxia: foi você quem ensinou a gente a imaginar longe e a sonhar grande.',
    ],
    foto: 'fotos/livro.jpg',
  },
  {
    id: 'pascoa',
    kicker: 'Parada 4 · Páscoa',
    titulo: 'Você ensinou muito mais que conteúdo.',
    texto: [
      'Você ensinou a gente a dividir, a pedir desculpas, a agradecer e a cuidar uns dos outros.',
      'Muitas das suas lições não estavam no quadro, mas são as que a gente vai levar para a vida inteira. Quando a gente crescer, vai lembrar de você em cada gesto de carinho que fizer por alguém.',
    ],
    foto: 'fotos/pascoa.jpg',
  },
  {
    id: 'escudo',
    kicker: 'Parada 5',
    titulo: 'Quando você nos <em>defendeu</em>.',
    texto: [
      'Teve dias em que tudo parecia grande demais para a gente. Dias de bronca, de medo, de coisas que pareciam injustas.',
      'E você ficou do nosso lado, mesmo quando era mais fácil não ficar. Acreditou na gente quando nem a gente acreditava. Você foi o nosso escudo, tia, e isso a gente nunca vai esquecer.',
    ],
  },
  {
    id: 'coracao',
    kicker: 'Parada 6',
    titulo: 'Quando você se preocupou com <em>cada um</em> de nós.',
    texto: [
      'Cada estrela aqui é um de nós. Você sabia o nome, o jeito e a história de cada uma delas.',
      'Percebia quem chegava triste, quem tinha faltado, quem estava com dificuldade e só precisava de um abraço ou de uma palavra. Você nunca viu só uma turma: viu cada um de nós. E cuidou de cada estrela como se ela fosse única.',
    ],
  },
  {
    id: 'convite',
    kicker: 'O centro da galáxia',
    titulo: 'Você nos acompanhou até <em>aqui</em>.',
    texto: [
      'Agora a gente está terminando o 9º ano. É o fim de uma etapa que começou lá atrás, com você segurando a nossa mão nas primeiras letras.',
      'E essa etapa não estaria completa sem você. Queremos você com a gente na nossa confraternização, para celebrar tudo o que vivemos juntos. A sua presença é o nosso maior presente.',
    ],
    botao: 'Eu vou!',
    final: true,
  },
];

// ---------------------------------------------------------------
// Música de fundo: começa no primeiro toque (o celular não deixa tocar sozinho)
// ---------------------------------------------------------------
const VOLUME = 0.6;
const musica = new Audio('musica.mp4?v=1');
musica.loop = true;
musica.preload = 'auto';
let musicaComecou = false;
let mudo = false;
let fadeId = null;

function fadeMusica(alvo, ms, depois) {
  clearInterval(fadeId);
  const inicio = musica.volume, passos = Math.max(1, Math.round(ms / 50));
  let n = 0;
  fadeId = setInterval(() => {
    n++;
    musica.volume = Math.min(1, Math.max(0, inicio + (alvo - inicio) * (n / passos)));
    if (n >= passos) { clearInterval(fadeId); depois?.(); }
  }, 50);
}
function tocarMusica() {
  if (mudo) return;
  const p = musica.play();
  if (p) p.then(() => fadeMusica(VOLUME, 2500)).catch(() => {});
}
function botaoSom() {
  const b = document.getElementById('som');
  b.setAttribute('aria-pressed', String(!mudo));
  b.setAttribute('aria-label', mudo ? 'Ligar a música' : 'Desligar a música');
  b.classList.toggle('mudo', mudo);
}
function comecarMusica() {
  if (musicaComecou) return;
  musicaComecou = true;
  musica.volume = 0;
  tocarMusica();
  document.getElementById('som').hidden = false;
}
document.getElementById('som').addEventListener('click', () => {
  mudo = !mudo;
  botaoSom();
  if (mudo) fadeMusica(0, 400, () => musica.pause());
  else tocarMusica();
});
document.addEventListener('visibilitychange', () => {
  if (!musicaComecou || mudo) return;
  if (document.hidden) musica.pause(); else tocarMusica();
});
document.getElementById('avancar').addEventListener('click', comecarMusica);

const DEPOIS_DO_SIM = {
  kicker: 'Confirmado',
  titulo: 'Obrigado, <em>tia Maura</em>.',
  texto: ['Você acabou de deixar a turma inteira feliz. A gente te espera lá, com o coração cheio de gratidão. Obrigado por tudo, por todos esses anos.'],
};

// ---------------------------------------------------------------
// Interface
// ---------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const ui = {
  painel: $('painel'), kicker: $('kicker'), titulo: $('titulo'), texto: $('texto'),
  convite: $('convite'), assinatura: $('assinatura'),
  voltar: $('voltar'), avancar: $('avancar'), whatsapp: $('whatsapp'),
  progresso: $('progresso'), carregando: $('carregando'),
};
$('c-data').textContent = CONFIG.data;
$('c-horario').textContent = CONFIG.horario;
$('c-local').textContent = CONFIG.local;
if (CONFIG.whatsapp) {
  const msg = encodeURIComponent('Oi! Aqui é a tia Maura. Recebi a viagem de vocês e eu vou na confraternização!');
  ui.whatsapp.href = `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
}
PARADAS.forEach(() => ui.progresso.appendChild(document.createElement('li')));

const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const celular = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;

let atual = 0;
let parte = 0; // qual trecho do texto da parada está aparecendo
let voando = false;
let confirmou = false;
let aoTrocarTexto = () => {};

const textosDe = (i) => (PARADAS[i].final && confirmou ? DEPOIS_DO_SIM.texto : PARADAS[i].texto);

function escreverPainel(i) {
  const p = PARADAS[i];
  const dados = (p.final && confirmou) ? { ...p, ...DEPOIS_DO_SIM } : p;
  const textos = textosDe(i);
  const ultima = parte >= textos.length - 1;
  ui.kicker.textContent = dados.kicker;
  ui.titulo.innerHTML = dados.titulo;
  ui.texto.textContent = textos[Math.min(parte, textos.length - 1)];
  ui.convite.hidden = !(p.final && ultima);
  ui.assinatura.hidden = !(p.final && ultima);
  ui.voltar.hidden = i === 0 && parte === 0;
  ui.whatsapp.hidden = !(p.final && confirmou && CONFIG.whatsapp);
  if (p.final && confirmou) ui.avancar.textContent = 'Ver a viagem de novo';
  else if (!ultima) ui.avancar.textContent = 'Continuar';
  else ui.avancar.textContent = p.botao || 'Continuar';
  [...ui.progresso.children].forEach((li, k) => {
    li.className = k === i ? 'ativo' : (k < i ? 'feito' : '');
  });
}

// Troca o trecho do texto com um esmaecer suave, sem mudar de parada.
function trocarTexto() {
  ui.texto.classList.add('trocando');
  setTimeout(() => {
    escreverPainel(atual);
    ui.texto.classList.remove('trocando');
    aoTrocarTexto();
  }, 320);
}

// Avança um trecho; devolve true se ainda havia texto na mesma parada.
function proximoTrecho() {
  if (PARADAS[atual].final && confirmou) return false;
  if (parte < textosDe(atual).length - 1) { parte++; trocarTexto(); return true; }
  return false;
}
function trechoAnterior() {
  if (parte > 0) { parte--; trocarTexto(); return true; }
  return false;
}

// ---------------------------------------------------------------
// Cena 3D
// ---------------------------------------------------------------
const canvas = $('cena');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
} catch (e) {
  renderer = null;
}

if (!renderer) {
  // Sem 3D: a história continua funcionando só com o texto.
  document.body.classList.add('sem3d');
  canvas.remove();
  ui.carregando.classList.add('saiu');
  escreverPainel(0);
  ui.painel.classList.remove('oculto');
  const ir = (i, trecho = 0) => {
    if (i < 0 || i >= PARADAS.length) return;
    atual = i; parte = trecho; escreverPainel(i);
  };
  ui.avancar.addEventListener('click', () => {
    if (proximoTrecho()) return;
    if (PARADAS[atual].final) {
      if (!confirmou) { confirmou = true; parte = 0; escreverPainel(atual); } else { confirmou = false; ir(0); }
    } else ir(atual + 1);
  });
  ui.voltar.addEventListener('click', () => {
    if (trechoAnterior() || atual === 0) return;
    ir(atual - 1, PARADAS[atual - 1].texto.length - 1);
  });
} else {
  iniciar3D();
}

function iniciar3D() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, celular ? 1.6 : 2));
  renderer.setClearColor(0x04050d, 1);

  const cena = new THREE.Scene();
  const FOV = 55;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 3000);
  const relogio = new THREE.Clock();
  const gerenciador = new THREE.LoadingManager();
  const carregador = new THREE.TextureLoader(gerenciador);

  // ---------- material de estrelas (pontos redondos e suaves) ----------
  const uTempo = { value: 0 };
  function materialEstrelas(tamanho, alfa = 1) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTempo,
        uTamanho: { value: tamanho },
        uPR: { value: renderer.getPixelRatio() },
        uAlfa: { value: alfa },
      },
      vertexShader: /* glsl */`
        uniform float uTempo, uTamanho, uPR;
        attribute vec3 aCor;
        attribute float aEscala, aFase;
        varying vec3 vCor;
        varying float vPerto;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = -mv.z;
          gl_PointSize = clamp(uTamanho * aEscala * uPR * (60.0 / dist), 0.0, 48.0 * uPR);
          float brilho = 0.72 + 0.28 * sin(uTempo * 1.4 + aFase);
          vCor = aCor * brilho;
          vPerto = smoothstep(1.0, 5.0, dist);
        }`,
      fragmentShader: /* glsl */`
        uniform float uAlfa;
        varying vec3 vCor;
        varying float vPerto;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0);
          gl_FragColor = vec4(vCor, a * uAlfa * vPerto);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }

  function nuvemDePontos(lista, tamanho, alfa) {
    const n = lista.length;
    const pos = new Float32Array(n * 3), cor = new Float32Array(n * 3);
    const esc = new Float32Array(n), fase = new Float32Array(n);
    lista.forEach((p, i) => {
      pos.set([p.x, p.y, p.z], i * 3);
      cor.set([p.cor.r, p.cor.g, p.cor.b], i * 3);
      esc[i] = p.escala; fase[i] = Math.random() * Math.PI * 2;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aCor', new THREE.BufferAttribute(cor, 3));
    g.setAttribute('aEscala', new THREE.BufferAttribute(esc, 1));
    g.setAttribute('aFase', new THREE.BufferAttribute(fase, 1));
    return new THREE.Points(g, materialEstrelas(tamanho, alfa));
  }

  // textura de brilho redondo (para núcleo, nebulosas e halos)
  function texturaBrilho() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.45)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.08)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const brilho = texturaBrilho();
  function halo(cor, tamanho, opacidade) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: brilho, color: cor, transparent: true, opacity: opacidade,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    s.scale.set(tamanho, tamanho, 1);
    return s;
  }

  // ---------- a galáxia ----------
  const RAIO = 60;
  const galaxia = new THREE.Group();
  cena.add(galaxia);
  {
    const N = celular ? 26000 : 50000;
    const BRACOS = 4;
    const cNucleo = new THREE.Color('#ffe2b0');
    const cMeio = new THREE.Color('#ff8fb8');
    const cFora = new THREE.Color('#6f9fff');
    const lista = [];
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    for (let i = 0; i < N; i++) {
      let x, y, z, t;
      if (i < N * 0.14) {
        // bojo central
        x = gauss() * 7; z = gauss() * 7; y = gauss() * 3.2;
        t = Math.min(1, Math.hypot(x, z) / RAIO);
      } else {
        t = Math.pow(Math.random(), 1.5);
        const r = 3 + t * RAIO;
        const braco = ((i % BRACOS) / BRACOS) * Math.PI * 2;
        const ang = braco + r * 0.085;
        const espalha = 1.6 + r * 0.2;
        const ale = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1);
        x = Math.cos(ang) * r + ale() * espalha;
        z = Math.sin(ang) * r + ale() * espalha;
        y = ale() * (1 + 3.5 * (1 - t));
      }
      const cor = t < 0.35
        ? cNucleo.clone().lerp(cMeio, t / 0.35)
        : cMeio.clone().lerp(cFora, Math.min(1, (t - 0.35) / 0.5));
      cor.multiplyScalar(0.55 + Math.random() * 0.45);
      const escala = 0.35 + Math.pow(Math.random(), 5) * 2.4;
      lista.push({ x, y, z, cor, escala });
    }
    galaxia.add(nuvemDePontos(lista, celular ? 1.15 : 1.0, 0.9));

    // núcleo brilhante
    galaxia.add(halo(new THREE.Color('#ffd9a0'), 34, 0.9));
    galaxia.add(halo(new THREE.Color('#ff9ac0'), 90, 0.35));

    // nebulosas espalhadas pelos braços
    const cores = ['#5a6dff', '#b45cff', '#ff6fa8', '#3fb8ff'];
    for (let i = 0; i < 18; i++) {
      const r = 14 + Math.random() * 44;
      const a = Math.random() * Math.PI * 2;
      const n = halo(new THREE.Color(cores[i % cores.length]), 26 + Math.random() * 30, 0.07 + Math.random() * 0.06);
      n.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 3, Math.sin(a) * r);
      galaxia.add(n);
    }
  }

  // estrelas do fundo, bem longe
  {
    const lista = [];
    const branco = new THREE.Color('#ffffff'), azul = new THREE.Color('#a9c4ff');
    for (let i = 0; i < (celular ? 2500 : 4000); i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(500 + Math.random() * 500);
      lista.push({ ...v, x: v.x, y: v.y, z: v.z, cor: branco.clone().lerp(azul, Math.random()), escala: 0.5 + Math.random() * 1.2 });
    }
    cena.add(nuvemDePontos(lista, 9, 0.8));
  }

  // ---------- as paradas ----------
  const historia = new THREE.Group();
  cena.add(historia);
  const ALTURA = 7;
  const raios = [52, 44, 37, 30, 23, 16];
  const angulos = [0.15, 1.2, 2.25, 3.3, 4.35, 5.4];
  const cima = new THREE.Vector3(0, 1, 0);

  function alvoDe(k) {
    return new THREE.Vector3(Math.cos(angulos[k]) * raios[k], ALTURA, Math.sin(angulos[k]) * raios[k]);
  }
  function direcaoDe(k) {
    const radial = new THREE.Vector3(Math.cos(angulos[k]), 0, Math.sin(angulos[k]));
    const tras = new THREE.Vector3(Math.sin(angulos[k]), 0, -Math.cos(angulos[k])); // de onde viemos
    return radial.multiplyScalar(0.55).add(cima.clone().multiplyScalar(0.45)).add(tras.multiplyScalar(0.7)).normalize();
  }

  // Cada parada: alvo (para onde a câmera olha), direção da câmera e tamanho do que precisa caber na tela
  const paradas3D = PARADAS.map((p, i) => {
    if (i === 0) return { alvo: new THREE.Vector3(0, 0, 0), dir: new THREE.Vector3(0, 0.62, 1).normalize(), tam: [118, 70], obj: null };
    if (p.final) return { alvo: new THREE.Vector3(0, 0, 0), dir: new THREE.Vector3(0.2, 1, 0.45).normalize(), tam: [96, 70], obj: null, final: true };
    const k = i - 1;
    return { alvo: alvoDe(k), dir: direcaoDe(k), tam: [12, 12], obj: null };
  });
  const posCamera = (s) => s.alvo.clone().add(s.dir.clone().multiplyScalar(s.dist || 30));

  // Constelação: estrelas + linhas que se desenham ao chegar
  function constelacao(vertices, arestas, escala, corLinha) {
    const g = new THREE.Group();
    const ouro = new THREE.Color('#fff1cf');
    const pts = nuvemDePontos(vertices.map(([x, y], i) => ({
      x: x * escala, y: y * escala, z: 0, cor: ouro, escala: i % 3 === 0 ? 3.2 : 2.4,
    })), 1.4, 0.35);
    g.add(pts);
    const pos = [];
    arestas.forEach(([a, b]) => {
      pos.push(vertices[a][0] * escala, vertices[a][1] * escala, 0, vertices[b][0] * escala, vertices[b][1] * escala, 0);
    });
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    lg.setDrawRange(0, 0);
    const linhas = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({
      color: corLinha, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    g.add(linhas);
    g.add(halo(new THREE.Color('#7f8cff'), escala * 4.2, 0.12));
    const total = pos.length / 3;
    return {
      grupo: g, revelado: 0, quer: 0,
      atualizar(dt) {
        this.revelado += (this.quer - this.revelado) * Math.min(1, dt * 1.2);
        const n = Math.floor(this.revelado * total / 2 + 0.001) * 2;
        lg.setDrawRange(0, Math.min(total, n + (this.revelado > 0.98 ? 2 : 0)));
        pts.material.uniforms.uAlfa.value = 0.35 + 0.65 * this.revelado;
      },
    };
  }

  // formas (coordenadas de -1 a 1)
  function girar(lista, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return lista.map(([x, y]) => [x * c - y * s, x * s + y * c]);
  }
  const LAPIS = {
    v: girar([[-1, 0], [-0.55, 0.2], [-0.55, -0.2], [0.72, 0.2], [0.72, -0.2], [1, 0.2], [1, -0.2]], 0.6),
    a: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6]],
  };
  const ESCUDO = {
    v: [[-0.78, 0.82], [0, 1], [0.78, 0.82], [0.8, 0.12], [0.5, -0.52], [0, -1], [-0.5, -0.52], [-0.8, 0.12], [0, 0.18]],
    a: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]],
  };
  const CORACAO = (() => {
    const v = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      v.push([x / 17, (y + 2) / 17]);
    }
    return { v, a: v.map((_, i) => [i, (i + 1) % n]) };
  })();

  const vivos = []; // coisas que se mexem a cada quadro

  PARADAS.forEach((p, i) => {
    const s = paradas3D[i];
    if (i === 0 || p.final) return;
    const grupo = new THREE.Group();
    grupo.position.copy(s.alvo);
    historia.add(grupo);
    s.grupo = grupo;

    if (p.foto) {
      const interno = new THREE.Group();
      grupo.add(interno);
      const tex = carregador.load(p.foto, (t) => {
        const prop = t.image.height / t.image.width;
        const w = 10, h = w * prop;
        foto.geometry.dispose();
        foto.geometry = new THREE.PlaneGeometry(w, h);
        moldura.geometry.dispose();
        moldura.geometry = new THREE.PlaneGeometry(w + 0.7, h + 1.6);
        moldura.position.y = -0.45;
        s.tam = [w + 0.7, h + 1.6];
        ajustarTela();
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      const moldura = new THREE.Mesh(new THREE.PlaneGeometry(10.7, 9), new THREE.MeshBasicMaterial({ color: 0xf2ece1 }));
      const foto = new THREE.Mesh(new THREE.PlaneGeometry(10, 7.4), new THREE.MeshBasicMaterial({ map: tex }));
      foto.position.z = 0.02;
      interno.add(moldura, foto);
      const h = halo(new THREE.Color('#ffd9a0'), 26, 0.18);
      h.position.z = -1;
      interno.add(h);
      const semente = i * 1.7;
      vivos.push((t) => {
        interno.rotation.z = Math.sin(t * 0.45 + semente) * 0.035;
        interno.rotation.y = Math.sin(t * 0.3 + semente) * 0.06;
        interno.position.y = Math.sin(t * 0.6 + semente) * 0.18;
      });
      return;
    }

    const forma = p.id === 'caminho' ? LAPIS : p.id === 'escudo' ? ESCUDO : CORACAO;
    const corLinha = p.id === 'coracao' ? new THREE.Color('#ff9cc4') : new THREE.Color('#ffd9a0');
    const c = constelacao(forma.v, forma.a, 4.6, corLinha);
    grupo.add(c.grupo);
    s.obj = c;
    vivos.push((t, dt) => c.atualizar(dt));

    if (p.id === 'caminho') {
      // rastro de estrelas que cresce até a parada: de pequenos até aqui
      const tras = new THREE.Vector3(Math.sin(angulos[0]), 0, -Math.cos(angulos[0]));
      const lado = new THREE.Vector3(Math.cos(angulos[0]), 0, Math.sin(angulos[0]));
      const lista = [];
      const cor = new THREE.Color('#fff1cf');
      for (let k = 1; k <= 16; k++) {
        const d = 6 + k * 2.6;
        const pos = tras.clone().multiplyScalar(d).add(lado.clone().multiplyScalar(Math.sin(k * 0.5) * 2.2));
        pos.y = -1.5 - k * 0.12;
        lista.push({ x: pos.x, y: pos.y, z: pos.z, cor, escala: 2.8 - k * 0.14 });
      }
      grupo.add(nuvemDePontos(lista, 1.5, 0.95));
    }

    if (p.id === 'coracao') {
      // uma estrela para cada aluno, em volta do coração
      const lista = [];
      const cores = [new THREE.Color('#ffffff'), new THREE.Color('#ffd1e3'), new THREE.Color('#cfe0ff')];
      let tentativas = 0;
      while (lista.length < 26 && tentativas++ < 500) {
        const x = (Math.random() - 0.5) * 22, y = (Math.random() - 0.5) * 15;
        if (Math.hypot(x / 1.15, y) < 6.2) continue;
        lista.push({ x, y, z: (Math.random() - 0.5) * 2, cor: cores[lista.length % 3], escala: 1.6 + Math.random() * 1.2 });
      }
      const alunos = nuvemDePontos(lista, 1.4, 0.3);
      c.grupo.add(alunos);
      vivos.push(() => { alunos.material.uniforms.uAlfa.value = 0.3 + 0.7 * c.revelado; });
    }
  });

  // explosão de estrelas no "Eu vou!"
  const explosao = (() => {
    const N = celular ? 900 : 1600;
    const dir = new Float32Array(N * 3), cor = new Float32Array(N * 3), vel = new Float32Array(N);
    const paleta = ['#ffd27a', '#ff9cc4', '#9cc2ff', '#ffffff'].map((c) => new THREE.Color(c));
    for (let i = 0; i < N; i++) {
      const d = new THREE.Vector3().randomDirection();
      dir.set([d.x, d.y, d.z], i * 3);
      const c = paleta[i % paleta.length];
      cor.set([c.r, c.g, c.b], i * 3);
      vel[i] = 6 + Math.random() * 22;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
    g.setAttribute('aCor', new THREE.BufferAttribute(cor, 3));
    g.setAttribute('aVel', new THREE.BufferAttribute(vel, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: { uP: { value: 0 }, uPR: { value: renderer.getPixelRatio() } },
      vertexShader: /* glsl */`
        uniform float uP, uPR;
        attribute vec3 aDir, aCor;
        attribute float aVel;
        varying vec3 vCor;
        void main() {
          float e = 1.0 - pow(1.0 - uP, 3.0);
          vec3 p = aDir * aVel * e + vec3(0.0, -2.0 * uP * uP, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(2.4 * uPR * (60.0 / -mv.z), 0.0, 30.0 * uPR);
          vCor = aCor;
        }`,
      fragmentShader: /* glsl */`
        uniform float uP;
        varying vec3 vCor;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0) * (1.0 - uP);
          gl_FragColor = vec4(vCor, a);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(g, m);
    pts.visible = false;
    pts.frustumCulled = false;
    pts.position.copy(paradas3D[PARADAS.length - 1].alvo);
    cena.add(pts);
    let t = -1;
    vivos.push((_, dt) => {
      if (t < 0) return;
      t += dt / 3.2;
      m.uniforms.uP.value = Math.min(1, t);
      if (t >= 1) { t = -1; pts.visible = false; }
    });
    return () => { t = 0; pts.visible = true; };
  })();

  // ---------- enquadramento (o que cabe na tela) ----------
  const deslocamento = { x: 0, y: 0, alvoX: 0, alvoY: 0 };

  function enquadramento() {
    const W = innerWidth, H = innerHeight;
    const lateral = W > H && (W >= 900 || H < 520);
    const p = PARADAS[atual];
    if (lateral) {
      const largPainel = ui.painel.offsetWidth + Math.max(32, W * 0.04) + 24;
      const livre = W - largPainel;
      const centroX = largPainel + livre / 2;
      return { fw: (livre / W) * 0.8, fh: 0.7, ox: -(centroX - W / 2), oy: 0 };
    }
    const altPainel = ui.painel.offsetHeight + 16 + 12;
    const topo = 52;
    const livre = Math.max(120, H - altPainel - topo);
    const centroY = topo + livre / 2;
    return { fw: 0.9, fh: (livre / H) * 0.9, ox: 0, oy: H / 2 - centroY };
  }

  function calcularDistancias() {
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const aspecto = innerWidth / innerHeight;
    const e = enquadramento();
    paradas3D.forEach((s) => {
      const [w, h] = s.tam;
      s.dist = Math.max(h / (e.fh * 2 * tan), w / (e.fw * 2 * tan * aspecto));
    });
    deslocamento.alvoX = e.ox;
    deslocamento.alvoY = e.oy;
  }

  function ajustarTela() {
    const W = innerWidth, H = innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    calcularDistancias();
    if (!voando) {
      deslocamento.x = deslocamento.alvoX;
      deslocamento.y = deslocamento.alvoY;
    }
    camera.updateProjectionMatrix();
  }

  // ---------- voo da câmera ----------
  const olhar = new THREE.Vector3();
  let voo = null;
  let orbita = 0;

  function apontarPara(s) {
    s.grupo?.lookAt(posCamera(s));
  }

  function voarPara(i, trecho = 0) {
    if (voando || i < 0 || i >= PARADAS.length) return;
    atual = i;
    parte = trecho;
    voando = true;
    ui.painel.classList.add('oculto');
    escreverPainel(i);
    calcularDistancias();
    const destino = paradas3D[i];
    apontarPara(destino);
    const p0 = camera.position.clone();
    const p1 = posCamera(destino);
    const meio = p0.clone().lerp(p1, 0.5);
    const longe = p0.distanceTo(p1);
    meio.y += longe * 0.22 + 4;
    meio.add(meio.clone().setY(0).normalize().multiplyScalar(longe * 0.1));
    const curva = new THREE.CatmullRomCurve3([p0, meio, p1]);
    const duracao = reduzido ? 1 : THREE.MathUtils.clamp(2.2 + longe / 55, 2.6, 4.4);
    voo = { curva, de: olhar.clone(), para: destino.alvo.clone(), t: 0, duracao };
    orbita = 0;
  }

  function chegou() {
    voando = false;
    voo = null;
    const s = paradas3D[atual];
    if (s.obj) s.obj.quer = 1;
    distSuave = s.dist;
    ui.painel.classList.remove('oculto');
  }
  aoTrocarTexto = calcularDistancias;

  const suave = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  // posição inicial
  ajustarTela();
  paradas3D.forEach((s) => s.grupo && apontarPara(s));
  camera.position.copy(posCamera(paradas3D[0])).multiplyScalar(1.6);
  olhar.set(0, 0, 0);

  let entrada = reduzido ? 1 : 0; // aproximação inicial quando abre
  let distSuave = paradas3D[0].dist; // a câmera se reajusta devagar quando o texto muda de tamanho

  function quadro() {
    const dt = Math.min(relogio.getDelta(), 0.05);
    const t = relogio.elapsedTime;
    uTempo.value = t;
    galaxia.rotation.y += dt * 0.012;
    vivos.forEach((f) => f(t, dt));

    let fov = FOV;
    if (voo) {
      voo.t += dt / voo.duracao;
      const k = suave(Math.min(1, voo.t));
      camera.position.copy(voo.curva.getPointAt(k));
      olhar.lerpVectors(voo.de, voo.para, k);
      if (!reduzido) fov = FOV + Math.sin(Math.PI * k) * 9;
      if (voo.t >= 1) chegou();
    } else {
      const s = paradas3D[atual];
      let dir = s.dir;
      if (s.final || atual === 0) {
        orbita += dt * (s.final ? 0.05 : 0.025);
        dir = s.dir.clone().applyAxisAngle(cima, orbita);
      }
      distSuave += (s.dist - distSuave) * Math.min(1, dt * 1.5);
      const base = s.alvo.clone().add(dir.clone().multiplyScalar(distSuave));
      if (entrada < 1) {
        entrada = Math.min(1, entrada + dt / 3.5);
        camera.position.lerpVectors(base.clone().multiplyScalar(1.6), base, suave(entrada));
      } else {
        base.x += Math.sin(t * 0.21) * 0.25;
        base.y += Math.sin(t * 0.17) * 0.2;
        camera.position.copy(base);
      }
      olhar.copy(s.alvo);
    }

    deslocamento.x += (deslocamento.alvoX - deslocamento.x) * Math.min(1, dt * 2.2);
    deslocamento.y += (deslocamento.alvoY - deslocamento.y) * Math.min(1, dt * 2.2);
    camera.fov = fov;
    camera.setViewOffset(innerWidth, innerHeight, deslocamento.x, deslocamento.y, innerWidth, innerHeight);
    camera.lookAt(olhar);
    renderer.render(cena, camera);
    requestAnimationFrame(quadro);
  }

  // ---------- controles ----------
  function avancar() {
    if (voando) return;
    if (proximoTrecho()) return;
    const p = PARADAS[atual];
    if (p.final) {
      if (!confirmou) {
        confirmou = true;
        parte = 0;
        explosao();
        ui.painel.classList.add('oculto');
        setTimeout(() => { escreverPainel(atual); ui.painel.classList.remove('oculto'); }, 900);
      } else {
        confirmou = false;
        voarPara(0);
      }
      return;
    }
    voarPara(atual + 1);
  }
  function voltar() {
    if (voando || trechoAnterior() || atual === 0) return;
    voarPara(atual - 1, PARADAS[atual - 1].texto.length - 1);
  }

  ui.avancar.addEventListener('click', avancar);
  ui.voltar.addEventListener('click', voltar);
  addEventListener('keydown', (e) => {
    if (e.target.closest?.('button, a')) return;
    if (['ArrowRight', 'ArrowDown', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); avancar(); }
    if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); voltar(); }
  });
  let rodaTravada = false;
  addEventListener('wheel', (e) => {
    if (rodaTravada || Math.abs(e.deltaY) < 25) return;
    if (e.target.closest?.('.painel') && ui.painel.scrollHeight > ui.painel.clientHeight) return;
    rodaTravada = true;
    setTimeout(() => (rodaTravada = false), 1200);
    if (PARADAS[atual].final && e.deltaY > 0) return;
    e.deltaY > 0 ? avancar() : voltar();
  }, { passive: true });
  let toqueY = null;
  canvas.addEventListener('touchstart', (e) => { toqueY = e.touches[0].clientY; }, { passive: true });
  canvas.addEventListener('touchend', (e) => {
    if (toqueY === null) return;
    const dy = toqueY - e.changedTouches[0].clientY;
    toqueY = null;
    if (Math.abs(dy) < 50) return;
    if (dy > 0 && !PARADAS[atual].final) avancar();
    if (dy < 0) voltar();
  }, { passive: true });

  let esperaResize;
  addEventListener('resize', () => {
    clearTimeout(esperaResize);
    esperaResize = setTimeout(ajustarTela, 120);
  });

  // ---------- começar ----------
  escreverPainel(0);
  let comecou = false;
  const comecar = () => {
    if (comecou) return;
    comecou = true;
    ajustarTela();
    ui.carregando.classList.add('saiu');
    relogio.getDelta();
    requestAnimationFrame(quadro);
    setTimeout(() => ui.painel.classList.remove('oculto'), reduzido ? 100 : 1800);
  };
  gerenciador.onLoad = () => (document.fonts?.ready || Promise.resolve()).then(comecar);
  gerenciador.onError = () => {};
  setTimeout(comecar, 6000); // se algo demorar demais, começa assim mesmo
}
