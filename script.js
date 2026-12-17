/* ==========================================================
   WEDDING POST · Milena & João
   ========================================================== */

/* ---------- CONFIGURAÇÕES (edite aqui) ---------- */
const DATA_DO_CASAMENTO = new Date('2027-04-10T16:30:00-03:00');

// Número do WhatsApp que vai receber as confirmações.
// Formato: código do país + DDD + número, só dígitos. Ex.: 5541999999999
const WHATSAPP = '5544999662304';

// Link da lista de presentes (loja, Pix, etc.)
const LINK_PRESENTES = '#';

/* ---------- Contagem regressiva ---------- */
function atualizarContagem() {
    const agora = new Date();
    let diff = DATA_DO_CASAMENTO - agora;

    if (diff <= 0) {
        document.getElementById('countdown').innerHTML =
            '<div style="grid-column:1/-1"><b>É HOJE!</b></div>';
        return;
    }

    const seg = Math.floor(diff / 1000);
    const dias = Math.floor(seg / 86400);
    const horas = Math.floor((seg % 86400) / 3600);
    const min = Math.floor((seg % 3600) / 60);
    const s = seg % 60;

    const pad = n => String(n).padStart(2, '0');
    document.getElementById('cd-dias').textContent = dias;
    document.getElementById('cd-horas').textContent = pad(horas);
    document.getElementById('cd-min').textContent = pad(min);
    document.getElementById('cd-seg').textContent = pad(s);
}
atualizarContagem();
setInterval(atualizarContagem, 1000);

/* ---------- Coluna de piadas ---------- */
const piadas = [
    'Por que o noivo chegou cedo à igreja? Porque ele queria ensaiar o "sim" mais uma vez, só para garantir.',
    'O casamento é igual ao futebol: o homem acha que é o técnico, mas só descobre depois que nem participou da escalação.',
    '— Amor, você me prefere ou prefere o bolo? — Hoje? Os dois. Mas o bolo não pergunta onde eu estava.',
    'O padrinho pergunta: "Já posso tirar a gravata?" O cerimonialista responde: "A cerimônia nem começou." E ele: "Mas a gravata já me aperta desde ontem."',
    'Dica do jornal: o segredo de um casamento feliz é o mesmo do bufê. Servir-se com moderação… e voltar mais duas vezes.',
    'A noiva se atrasou só dez minutos. Para uma noiva, isso é pontualidade britânica.',
    'Qual é a diferença entre o noivo e o garçom? O garçom sabe exatamente onde vai estar às 22h.',
    'O convidado olhou para o cronograma e perguntou: "Que o pau tore" é horário de quê? Resposta: de não ir embora antes da hora.'
];

let ultimaPiada = -1;
function sortearPiada() {
    let i;
    do { i = Math.floor(Math.random() * piadas.length); }
    while (i === ultimaPiada && piadas.length > 1);
    ultimaPiada = i;
    document.getElementById('joke-text').textContent = piadas[i];
}
sortearPiada();
document.getElementById('joke-btn').addEventListener('click', sortearPiada);

/* ---------- Lista de presentes ---------- */
// Para adicionar ou remover um presente, mexa só nesta lista.
const presentes = [
    { nome: 'Uma luminária para iluminar nossa história.',    foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/01_Luminaria.png', link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Taco de beisebol para a noiva impor respeito.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/03_Taco_Dialogo.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Vale camisa nova do Palmeiras sem precisar pedir autorização.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/09_Vale_Camisa_Palmeiras.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Jogo de panelas para temperar nossa vida a dois.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/16_Jogo_Panelas.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Fundo de indenização por móveis destruídos pelo Chokito e Faísca.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/05_Fundo_Indenizacao_Cachorros.png',  link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Geladeira Frost Free.',    foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/24_Geladeira.png', link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Fogão quatro bocas.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/20_Fogao.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Air Fryer 4L.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/14_Air_Fryer.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Pipoqueira para assistir às fofocas da vizinhança.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/06_Pipoqueira.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Gelol para o pós jogo do João.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/02_Gelol_Palmeiras.png',  link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Curso de telepatia para o noivo descobrir o que a noiva quer.',    foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/04_Curso_Telepatia.png', link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Uma coberta individual para o noivo não passar frio.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/07_Coberta_Individual.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Ajude os noivos a saírem do Serasa.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/12_Ajude_Noivos_Serasa.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Cadeira de balanço para envelhecermos juntos.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/17_Cadeiras_Balanco.png',  link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Liquidificador Turbo.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/11_Liquidificador.png',  link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Sofá para os humanos, já que os cachorros dominaram o atual.',    foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/22_Sofa.png', link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Cafeteira elétrica.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/08_Cafeteira.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Rede para descansarmos abraçadinhos.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/13_Rede.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Lava-louças para garantir a paz no casamento.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/21_Lava_Loucas.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Exaustor para eliminar o cheiro das experiências culinárias.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/15_Exaustor.png',  link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Churrasqueira para os noivos receberem os amigos.',    foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/18_Churrasqueira.png', link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Sanduicheira para os dias em que o jantar der errado.',   foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/10_Sanduicheira.png',    link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Ar-condicionado Inverter.',         foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/23_Ar_Condicionado.png',   link: 'https://LINK-DO-PRESENTE' },
    { nome: 'Micro-ondas para esquentar o jantar e a paixão.',      foto: 'C:/Users/milen/OneDrive/Documentos/Casamento/19_Microondas.png',  link: 'https://LINK-DO-PRESENTE' },
];

const grade = document.getElementById('gift-grid');
presentes.forEach(p => {
    const card = document.createElement('article');
    card.className = 'gift';
    card.innerHTML = `
        <div class="gift-img">
            <img src="${p.foto}" alt="${p.nome}" loading="lazy" onerror="this.parentElement.classList.add('empty')">
            <span>Foto</span>
        </div>
        <h3>${p.nome}</h3>
        <a class="btn-line" href="${p.link}" target="_blank" rel="noopener">Presentear</a>
    `;
    grade.appendChild(card);
});

/* ---------- RSVP via WhatsApp ---------- */
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const f = new FormData(this);

    const vai = f.get('resposta') === 'vou';
    let texto = `Olá, Milena e João! Aqui é ${f.get('nome')}.\n`;
    texto += vai
        ? 'Confirmo minha presença no casamento de vocês em 10/04/2027. 🎉'
        : 'Infelizmente não poderei comparecer, mas desejo muita felicidade a vocês. 💛';

    const msg = (f.get('msg') || '').trim();
    if (msg) texto += `\n\nRecado: ${msg}`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank');
});
