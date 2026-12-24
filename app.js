"use strict";

/* =====================================================================
   CONFIGURAÇÃO DA LOJA
   Para reaproveitar com um cliente real, troque só este bloco e o
   CARDÁPIO logo abaixo. O resto do código não precisa mudar.
   ===================================================================== */
const CONFIG = {
  // ATENÇÃO: demo com loja fictícia. Para cliente real, demo: false
  // e o WhatsApp verdadeiro da loja.
  demo: true,
  nomeLoja: "Burger da Praça",
  slogan: "Lanche caprichado, preço justo — direto no seu WhatsApp.",
  // Número PLACEHOLDER da demo (não é loja de verdade).
  // Formato: 55 + DDD + número, só dígitos.
  whatsappLoja: "5567999990000",
  horarioTexto: "Seg a sáb, 18h às 23h30",
  abertura: 18,        // hora que abre (18 = 18h)
  fechamento: 23.5,    // hora que fecha (23.5 = 23h30)
  diasFechado: [0],    // 0 = domingo, 1 = segunda ... 6 = sábado
  taxaEntrega: 6.0,    // em R$
  entregaGratisAcima: 60.0, // subtotal a partir do qual a entrega é grátis (null desliga)
  enderecoRetirada: "Rua das Palmeiras, 123 — Centro (endereço fictício da demo)",
  cores: {
    primaria: "#c62828",
    primariaEscura: "#8e1414",
    secundaria: "#ffb300",
    fundo: "#fff8f0",
  },
};

/* =====================================================================
   CARDÁPIO (fictício, preços plausíveis para Campo Grande/MS)
   Grupos de opções podem ser reaproveitados em vários itens.
   tipo "radio" = escolhe um; tipo "checkbox" = escolhe vários.
   ===================================================================== */
const GRUPO_PONTO = {
  id: "ponto", titulo: "Ponto da carne", dica: "Escolha 1", tipo: "radio", obrigatorio: true,
  opcoes: [
    { nome: "Mal passada", preco: 0 },
    { nome: "Ao ponto", preco: 0, padrao: true },
    { nome: "Bem passada", preco: 0 },
  ],
};
const GRUPO_ADICIONAIS = {
  id: "adicionais", titulo: "Adicionais", dica: "Pode escolher vários", tipo: "checkbox",
  opcoes: [
    { nome: "Bacon crocante", preco: 6 },
    { nome: "Queijo extra", preco: 4 },
    { nome: "Ovo", preco: 3 },
    { nome: "Hambúrguer extra (120 g)", preco: 10 },
    { nome: "Maionese da casa extra", preco: 2 },
  ],
};
const GRUPO_TIRAR = {
  id: "tirar", titulo: "Tirar algum ingrediente?", dica: "Sem custo", tipo: "checkbox",
  opcoes: [
    { nome: "Sem alface", preco: 0 },
    { nome: "Sem tomate", preco: 0 },
    { nome: "Sem cebola", preco: 0 },
    { nome: "Sem maionese", preco: 0 },
  ],
};
const GRUPO_MOLHOS = {
  id: "molhos", titulo: "Molhos extras", dica: "Pode escolher vários", tipo: "checkbox",
  opcoes: [
    { nome: "Maionese da casa", preco: 2 },
    { nome: "Barbecue", preco: 2 },
    { nome: "Molho de alho", preco: 2 },
  ],
};

const CARDAPIO = [
  {
    id: "lanches", nome: "Lanches", emoji: "🍔",
    descricao: "Todos acompanham maionese da casa.",
    itens: [
      { id: "x-salada", nome: "X-Salada", emoji: "🍔", preco: 24,
        descricao: "Hambúrguer 120 g, queijo, alface, tomate e maionese da casa no pão brioche.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "x-bacon", nome: "X-Bacon", emoji: "🥓", preco: 29, destaque: "MAIS PEDIDO",
        descricao: "Hambúrguer 120 g, bacon crocante, queijo cheddar, alface e tomate.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "smash-duplo", nome: "Smash Duplo", emoji: "🔥", preco: 32,
        descricao: "Dois smash de 80 g prensados na chapa, cheddar cremoso e picles.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "x-tudo", nome: "X-Tudo da Praça", emoji: "👑", preco: 36,
        descricao: "Hambúrguer, bacon, ovo, presunto, queijo, alface, tomate e batata palha.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "frango-crocante", nome: "Frango Crocante", emoji: "🍗", preco: 27,
        descricao: "Filé de frango empanado, queijo, alface e molho de alho.",
        opcoes: [GRUPO_ADICIONAIS, GRUPO_TIRAR] },
    ],
  },
  {
    id: "combos", nome: "Combos", emoji: "🎁",
    descricao: "Lanche + acompanhamento + bebida, mais barato que separado.",
    itens: [
      { id: "combo-individual", nome: "Combo Individual", emoji: "🍔", preco: 39, destaque: "ECONOMIA",
        descricao: "X-Salada + batata frita pequena + refrigerante lata.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "combo-casal", nome: "Combo Casal", emoji: "💑", preco: 69,
        descricao: "2 X-Bacon + batata frita grande + refrigerante 1 L.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
      { id: "combo-familia", nome: "Combo Família", emoji: "👨‍👩‍👧‍👦", preco: 119,
        descricao: "4 X-Salada + 2 batatas grandes + refrigerante 2 L.",
        opcoes: [GRUPO_PONTO, GRUPO_ADICIONAIS, GRUPO_TIRAR] },
    ],
  },
  {
    id: "porcoes", nome: "Porções", emoji: "🍟",
    descricao: "Para acompanhar ou petiscar.",
    itens: [
      { id: "batata-frita", nome: "Batata Frita", emoji: "🍟", preco: 22,
        descricao: "Porção generosa com páprica e sal grosso moído na hora.",
        opcoes: [GRUPO_MOLHOS] },
      { id: "batata-cheddar-bacon", nome: "Batata Cheddar e Bacon", emoji: "🧀", preco: 32, destaque: "MAIS PEDIDO",
        descricao: "Batata frita coberta com cheddar cremoso e bacon crocante.",
        opcoes: [GRUPO_MOLHOS] },
      { id: "mandioca-frita", nome: "Mandioca Frita", emoji: "🌿", preco: 24,
        descricao: "Mandioca macia por dentro, crocante por fora. Acompanha molho de alho.",
        opcoes: [GRUPO_MOLHOS] },
      { id: "calabresa-acebolada", nome: "Calabresa Acebolada", emoji: "🧅", preco: 34,
        descricao: "Calabresa fatiada na chapa com cebola dourada e farofa da casa.",
        opcoes: [GRUPO_MOLHOS] },
    ],
  },
  {
    id: "bebidas", nome: "Bebidas", emoji: "🥤",
    descricao: "Geladinhas, direto da geladeira.",
    itens: [
      { id: "refri-lata", nome: "Refrigerante lata 350 ml", emoji: "🥤", preco: 6,
        descricao: "Coca-Cola, Guaraná ou Fanta. Diga o sabor na observação.", opcoes: [] },
      { id: "refri-1l", nome: "Refrigerante 1 L", emoji: "🍾", preco: 12,
        descricao: "Coca-Cola ou Guaraná.", opcoes: [] },
      { id: "suco-natural", nome: "Suco natural 500 ml", emoji: "🍊", preco: 12,
        descricao: "Laranja ou maracujá, feito na hora.", opcoes: [] },
      { id: "agua", nome: "Água mineral 500 ml", emoji: "💧", preco: 4,
        descricao: "Com ou sem gás.", opcoes: [] },
    ],
  },
];

/* =====================================================================
   Funções puras (sem DOM) — testáveis e reaproveitáveis
   ===================================================================== */
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularTotais(carrinho, tipoEntrega, config) {
  const subtotal = carrinho.reduce((soma, linha) => soma + linha.precoUnit * linha.qtd, 0);
  let taxa = 0;
  if (tipoEntrega === "entrega" && subtotal > 0) {
    const gratis = config.entregaGratisAcima != null && subtotal >= config.entregaGratisAcima;
    taxa = gratis ? 0 : config.taxaEntrega;
  }
  return { subtotal, taxa, total: subtotal + taxa };
}

function montarMensagem(pedido, config) {
  const linhas = [];
  linhas.push(`*Novo pedido — ${config.nomeLoja}*${config.demo ? " (DEMO)" : ""}`);
  linhas.push("");
  pedido.itens.forEach((linha) => {
    linhas.push(`${linha.qtd}x ${linha.nome} — ${formatarPreco(linha.precoUnit * linha.qtd)}`);
    linha.opcoes.forEach((op) => {
      const extra = op.preco > 0 ? ` (+${formatarPreco(op.preco)})` : "";
      linhas.push(`   • ${op.nome}${extra}`);
    });
    if (linha.obs) linhas.push(`   Obs.: ${linha.obs}`);
  });
  linhas.push("");
  linhas.push(`Subtotal: ${formatarPreco(pedido.totais.subtotal)}`);
  if (pedido.tipo === "entrega") {
    linhas.push(pedido.totais.taxa === 0
      ? "Entrega: grátis 🎉"
      : `Taxa de entrega: ${formatarPreco(pedido.totais.taxa)}`);
  }
  linhas.push(`*Total: ${formatarPreco(pedido.totais.total)}*`);
  linhas.push("");
  linhas.push(`Nome: ${pedido.nome}`);
  linhas.push(`WhatsApp: ${pedido.whatsapp}`);
  if (pedido.tipo === "entrega") {
    linhas.push(`Entrega: ${pedido.endereco}`);
    if (pedido.complemento) linhas.push(`Complemento: ${pedido.complemento}`);
  } else {
    linhas.push("Retirada no local");
  }
  let pagamento = `Pagamento: ${pedido.pagamento}`;
  if (pedido.pagamento === "Dinheiro" && pedido.trocoPara > 0) {
    pagamento += ` (troco para ${formatarPreco(pedido.trocoPara)}`;
    if (pedido.trocoPara > pedido.totais.total) {
      pagamento += ` — troco de ${formatarPreco(pedido.trocoPara - pedido.totais.total)}`;
    }
    pagamento += ")";
  }
  linhas.push(pagamento);
  if (pedido.obs) linhas.push(`Observação: ${pedido.obs}`);
  return linhas.join("\n");
}

function lojaAberta(agora, config) {
  if (config.diasFechado.includes(agora.getDay())) return false;
  const hora = agora.getHours() + agora.getMinutes() / 60;
  if (config.fechamento > config.abertura) {
    return hora >= config.abertura && hora < config.fechamento;
  }
  return hora >= config.abertura || hora < config.fechamento; // fecha de madrugada
}

/* =====================================================================
   Interface (só roda no navegador)
   ===================================================================== */
if (typeof document !== "undefined") {
  const $ = (sel) => document.querySelector(sel);
  const escapar = (txt) => String(txt).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let carrinho = [];        // linhas: {chave, nome, precoUnit, qtd, opcoes, obs}
  let itemAtual = null;     // item aberto no modal
  let qtdAtual = 1;

  /* ----- Cabeçalho e cores a partir da CONFIG ----- */
  function aplicarConfig() {
    const raiz = document.documentElement.style;
    raiz.setProperty("--primaria", CONFIG.cores.primaria);
    raiz.setProperty("--primaria-escura", CONFIG.cores.primariaEscura);
    raiz.setProperty("--secundaria", CONFIG.cores.secundaria);
    raiz.setProperty("--fundo", CONFIG.cores.fundo);
    document.title = `${CONFIG.nomeLoja}${CONFIG.demo ? " (DEMO)" : ""} — Peça pelo WhatsApp`;
    $("#loja-nome").textContent = CONFIG.nomeLoja;
    $("#loja-slogan").textContent = CONFIG.slogan;
    $("#loja-horario").textContent = CONFIG.horarioTexto;
    $("#loja-entrega").textContent =
      `🛵 Entrega ${formatarPreco(CONFIG.taxaEntrega)}` +
      (CONFIG.entregaGratisAcima != null
        ? ` · grátis em pedidos acima de ${formatarPreco(CONFIG.entregaGratisAcima)}` : "") +
      " · 🏪 Retirada no local";
    $("#rodape-loja").textContent = `${CONFIG.nomeLoja} · ${CONFIG.horarioTexto}`;
    const aberta = lojaAberta(new Date(), CONFIG);
    const status = $("#status-loja");
    status.textContent = aberta ? "● Aberto agora" : "● Fechado no momento";
    status.className = "status " + (aberta ? "aberto" : "fechado");
    $("#ck-retirada-info").textContent = `🏪 Retirada em: ${CONFIG.enderecoRetirada}`;
  }

  /* ----- Cardápio ----- */
  function renderCardapio() {
    $("#nav-categorias").innerHTML = CARDAPIO.map((cat) =>
      `<a href="#cat-${cat.id}">${cat.emoji} ${escapar(cat.nome)}</a>`).join("");

    $("#cardapio").innerHTML = CARDAPIO.map((cat) => `
      <section class="categoria" id="cat-${cat.id}">
        <h2>${cat.emoji} ${escapar(cat.nome)}</h2>
        <p class="cat-desc">${escapar(cat.descricao)}</p>
        <div class="cards">
          ${cat.itens.map((item) => `
            <button class="card" data-item="${item.id}">
              <span class="card-emoji" aria-hidden="true">${item.emoji}</span>
              <span class="card-corpo">
                <span class="card-nome">${escapar(item.nome)}${
                  item.destaque ? `<span class="card-destaque">${escapar(item.destaque)}</span>` : ""}</span>
                <span class="card-desc">${escapar(item.descricao)}</span>
                <span class="card-rodape">
                  <span class="card-preco">${formatarPreco(item.preco)}</span>
                  <span class="card-add">Adicionar +</span>
                </span>
              </span>
            </button>`).join("")}
        </div>
      </section>`).join("");

    document.querySelectorAll("[data-item]").forEach((btn) =>
      btn.addEventListener("click", () => abrirItem(btn.dataset.item)));
  }

  function acharItem(id) {
    for (const cat of CARDAPIO) {
      const item = cat.itens.find((i) => i.id === id);
      if (item) return item;
    }
    return null;
  }

  /* ----- Modal do item ----- */
  function abrirItem(id) {
    itemAtual = acharItem(id);
    qtdAtual = 1;
    $("#item-emoji").textContent = itemAtual.emoji;
    $("#item-nome").textContent = itemAtual.nome;
    $("#item-desc").textContent = itemAtual.descricao;
    $("#item-preco-base").textContent = formatarPreco(itemAtual.preco);
    $("#item-obs").value = "";
    $("#item-qtd").textContent = qtdAtual;

    $("#item-opcoes").innerHTML = itemAtual.opcoes.map((grupo) => `
      <div class="grupo-opcoes">
        <h3>${escapar(grupo.titulo)}</h3>
        <p class="grupo-dica">${escapar(grupo.dica)}</p>
        ${grupo.opcoes.map((op, idx) => `
          <label class="opcao">
            <input type="${grupo.tipo}" name="grupo-${grupo.id}" value="${idx}"
              ${op.padrao ? "checked" : ""}>
            <span class="opcao-nome">${escapar(op.nome)}</span>
            <span class="opcao-preco">${op.preco > 0 ? "+" + formatarPreco(op.preco) : "grátis"}</span>
          </label>`).join("")}
      </div>`).join("");

    document.querySelectorAll("#item-opcoes input").forEach((input) =>
      input.addEventListener("change", atualizarBotaoAdd));
    atualizarBotaoAdd();
    mostrar("#modal-item");
  }

  function opcoesSelecionadas() {
    const selecionadas = [];
    itemAtual.opcoes.forEach((grupo) => {
      document.querySelectorAll(`input[name="grupo-${grupo.id}"]:checked`)
        .forEach((input) => selecionadas.push(grupo.opcoes[Number(input.value)]));
    });
    return selecionadas;
  }

  function precoUnitAtual() {
    return itemAtual.preco + opcoesSelecionadas().reduce((s, op) => s + op.preco, 0);
  }

  function atualizarBotaoAdd() {
    $("#item-qtd").textContent = qtdAtual;
    $("#btn-add-item").textContent =
      `Adicionar · ${formatarPreco(precoUnitAtual() * qtdAtual)}`;
  }

  function adicionarAoCarrinho() {
    const opcoes = opcoesSelecionadas();
    const obs = $("#item-obs").value.trim();
    const chave = JSON.stringify([itemAtual.id, opcoes.map((o) => o.nome).sort(), obs]);
    const existente = carrinho.find((l) => l.chave === chave);
    if (existente) {
      existente.qtd += qtdAtual;
    } else {
      carrinho.push({
        chave, nome: itemAtual.nome, precoUnit: precoUnitAtual(),
        qtd: qtdAtual, opcoes, obs,
      });
    }
    esconder("#modal-item");
    atualizarCarrinho();
  }

  /* ----- Carrinho ----- */
  function tipoEntregaAtual() {
    return document.querySelector('input[name="ck-tipo"]:checked').value;
  }

  function htmlResumo(totais, tipo) {
    let html = `<div class="resumo-linha"><span>Subtotal</span><span>${formatarPreco(totais.subtotal)}</span></div>`;
    if (tipo === "entrega") {
      html += totais.taxa === 0 && totais.subtotal > 0
        ? `<div class="resumo-linha"><span>Taxa de entrega</span><span class="gratis">Grátis 🎉</span></div>`
        : `<div class="resumo-linha"><span>Taxa de entrega</span><span>${formatarPreco(totais.taxa)}</span></div>`;
      if (CONFIG.entregaGratisAcima != null && totais.subtotal > 0 &&
          totais.subtotal < CONFIG.entregaGratisAcima) {
        html += `<div class="resumo-linha"><span>Faltam ${formatarPreco(CONFIG.entregaGratisAcima - totais.subtotal)} para entrega grátis</span><span></span></div>`;
      }
    } else {
      html += `<div class="resumo-linha"><span>Retirada no local</span><span class="gratis">Sem taxa</span></div>`;
    }
    html += `<div class="resumo-total"><span>Total</span><span>${formatarPreco(totais.total)}</span></div>`;
    return html;
  }

  function atualizarCarrinho() {
    const qtdTotal = carrinho.reduce((s, l) => s + l.qtd, 0);
    const totais = calcularTotais(carrinho, "entrega", CONFIG);
    const btn = $("#btn-carrinho");
    btn.hidden = qtdTotal === 0;
    $("#carrinho-qtd").textContent = qtdTotal;
    $("#carrinho-total").textContent = formatarPreco(totais.total);

    $("#carrinho-vazio").hidden = carrinho.length > 0;
    $("#btn-ir-checkout").hidden = carrinho.length === 0;
    $("#carrinho-itens").innerHTML = carrinho.map((linha, i) => `
      <div class="linha-carrinho">
        <div class="linha-corpo">
          <div class="linha-nome">${escapar(linha.nome)}</div>
          ${linha.opcoes.length ? `<div class="linha-detalhes">${
            linha.opcoes.map((op) => escapar(op.nome)).join(" · ")}</div>` : ""}
          ${linha.obs ? `<div class="linha-detalhes">Obs.: ${escapar(linha.obs)}</div>` : ""}
          <div class="qtd-controle linha-qtd">
            <button data-qtd="${i}:-1" aria-label="Diminuir">−</button>
            <span>${linha.qtd}</span>
            <button data-qtd="${i}:1" aria-label="Aumentar">+</button>
          </div>
          <br><button class="linha-remover" data-remover="${i}">Remover</button>
        </div>
        <div class="linha-preco">${formatarPreco(linha.precoUnit * linha.qtd)}</div>
      </div>`).join("");

    document.querySelectorAll("[data-qtd]").forEach((b) =>
      b.addEventListener("click", () => {
        const [i, delta] = b.dataset.qtd.split(":").map(Number);
        carrinho[i].qtd += delta;
        if (carrinho[i].qtd <= 0) carrinho.splice(i, 1);
        atualizarCarrinho();
      }));
    document.querySelectorAll("[data-remover]").forEach((b) =>
      b.addEventListener("click", () => {
        carrinho.splice(Number(b.dataset.remover), 1);
        atualizarCarrinho();
      }));

    $("#carrinho-resumo").innerHTML = carrinho.length ? htmlResumo(totais, "entrega") : "";
    atualizarResumoCheckout();
  }

  function atualizarResumoCheckout() {
    const tipo = tipoEntregaAtual();
    $("#ck-endereco-bloco").hidden = tipo !== "entrega";
    $("#ck-retirada-info").hidden = tipo !== "retirada";
    $("#checkout-resumo").innerHTML =
      htmlResumo(calcularTotais(carrinho, tipo, CONFIG), tipo);
  }

  /* ----- Etapas do modal do carrinho ----- */
  function mostrarEtapa(id) {
    ["#etapa-itens", "#etapa-checkout", "#etapa-confirmacao"].forEach((s) =>
      $(s).hidden = s !== id);
    document.querySelector("#modal-carrinho .folha").scrollTop = 0;
  }
  function mostrar(sel) { $(sel).hidden = false; document.body.style.overflow = "hidden"; }
  function esconder(sel) { $(sel).hidden = true; document.body.style.overflow = ""; }

  /* ----- Checkout ----- */
  function enviarCheckout(evento) {
    evento.preventDefault();
    const erro = $("#checkout-erro");
    const nome = $("#ck-nome").value.trim();
    const whatsapp = $("#ck-whatsapp").value.trim();
    const tipo = tipoEntregaAtual();
    const endereco = $("#ck-endereco").value.trim();
    const pagamento = document.querySelector('input[name="ck-pagamento"]:checked').value;

    const falhar = (msg) => { erro.textContent = msg; erro.hidden = false; };
    erro.hidden = true;
    if (!carrinho.length) return falhar("Seu carrinho está vazio.");
    if (nome.length < 2) return falhar("Informe seu nome para a loja te identificar.");
    const digitos = whatsapp.replace(/\D/g, "");
    if (digitos.length < 10 || digitos.length > 13)
      return falhar("Confira seu WhatsApp: precisa ter DDD + número.");
    if (tipo === "entrega" && endereco.length < 8)
      return falhar("Informe o endereço completo (rua, número e bairro).");

    const trocoTexto = $("#ck-troco").value.replace(/[^\d,.-]/g, "").replace(",", ".");
    const pedido = {
      nome, whatsapp, tipo, endereco,
      complemento: $("#ck-complemento").value.trim(),
      pagamento,
      trocoPara: pagamento === "Dinheiro" ? parseFloat(trocoTexto) || 0 : 0,
      obs: $("#ck-obs").value.trim(),
      itens: carrinho,
      totais: calcularTotais(carrinho, tipo, CONFIG),
    };

    const mensagem = montarMensagem(pedido, CONFIG);
    $("#confirmacao-mensagem").textContent = mensagem;
    $("#btn-enviar-whatsapp").href =
      `https://wa.me/${CONFIG.whatsappLoja}?text=${encodeURIComponent(mensagem)}`;
    mostrarEtapa("#etapa-confirmacao");
  }

  /* ----- Ligações de eventos ----- */
  document.querySelectorAll("[data-fechar]").forEach((b) =>
    b.addEventListener("click", () => esconder("#" + b.dataset.fechar)));
  document.querySelectorAll(".overlay").forEach((overlay) =>
    overlay.addEventListener("click", (e) => { if (e.target === overlay) esconder("#" + overlay.id); }));

  $("#item-qtd-menos").addEventListener("click", () => {
    qtdAtual = Math.max(1, qtdAtual - 1); atualizarBotaoAdd();
  });
  $("#item-qtd-mais").addEventListener("click", () => {
    qtdAtual += 1; atualizarBotaoAdd();
  });
  $("#btn-add-item").addEventListener("click", adicionarAoCarrinho);

  $("#btn-carrinho").addEventListener("click", () => {
    mostrarEtapa("#etapa-itens");
    mostrar("#modal-carrinho");
  });
  $("#btn-ir-checkout").addEventListener("click", () => {
    atualizarResumoCheckout();
    mostrarEtapa("#etapa-checkout");
  });
  $("#btn-voltar-itens").addEventListener("click", () => mostrarEtapa("#etapa-itens"));
  $("#btn-voltar-checkout").addEventListener("click", () => mostrarEtapa("#etapa-checkout"));
  $("#form-checkout").addEventListener("submit", enviarCheckout);

  document.querySelectorAll('input[name="ck-tipo"]').forEach((r) =>
    r.addEventListener("change", atualizarResumoCheckout));
  document.querySelectorAll('input[name="ck-pagamento"]').forEach((r) =>
    r.addEventListener("change", () => {
      $("#ck-troco-bloco").hidden =
        document.querySelector('input[name="ck-pagamento"]:checked').value !== "Dinheiro";
    }));

  aplicarConfig();
  renderCardapio();
  atualizarCarrinho();
}

/* Exporta as funções puras para teste com Node (ignorado no navegador). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { CONFIG, CARDAPIO, formatarPreco, calcularTotais, montarMensagem, lojaAberta };
}
