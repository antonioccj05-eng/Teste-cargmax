(() => {
  "use strict";

  const STORAGE_KEY = "cargamax_state_v1";
  const API_URL = "http://127.0.0.1:8000/api/state";

  const EXERCICIOS_BASE = [
    { nome: "Supino reto com barra", grupo: "Peito", aliases: ["supino", "bench"] },
    { nome: "Supino inclinado com halteres", grupo: "Peito", aliases: ["inclinado"] },
    { nome: "Crucifixo máquina (Peck Deck)", grupo: "Peito", aliases: ["voador", "peck deck", "crucifixo"] },
    { nome: "Cross-over polia alta", grupo: "Peito", aliases: ["crossover", "cabo"] },
    { nome: "Puxada frontal aberta", grupo: "Costas", aliases: ["pulldown", "puxador"] },
    { nome: "Remada curvada com barra", grupo: "Costas", aliases: ["remada"] },
    { nome: "Remada baixa no triângulo", grupo: "Costas", aliases: ["remada baixa"] },
    { nome: "Desenvolvimento militar", grupo: "Ombros", aliases: ["ombro", "ohp"] },
    { nome: "Elevação lateral com halteres", grupo: "Ombros", aliases: ["lateral"] },
    { nome: "Rosca direta com barra", grupo: "Bíceps", aliases: ["rosca", "biceps"] },
    { nome: "Tríceps pulley barra", grupo: "Tríceps", aliases: ["triceps", "corda"] },
    { nome: "Agachamento livre", grupo: "Pernas", aliases: ["agachamento", "squat"] },
    { nome: "Leg press 45°", grupo: "Pernas", aliases: ["leg"] },
    { nome: "Cadeira extensora", grupo: "Pernas", aliases: ["extensora"] },
    { nome: "Mesa flexora", grupo: "Pernas", aliases: ["flexora"] },
    { nome: "Elevação pélvica com barra", grupo: "Glúteos", aliases: ["hip thrust", "pelvica"] },
    { nome: "Panturrilha em pé", grupo: "Panturrilha", aliases: ["gemeos"] },
    { nome: "Abdominal supra no cabo", grupo: "Abdômen", aliases: ["abs"] }
  ];

  const defaultState = () => ({
    sessaoAtual: { titulo: "Sessão Livre", series: [] },
    historicoTreinos: [],
    macros: [],
    timerEndAt: null
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let timerInterval = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
  }

  function startTimer(seconds) {
    state.timerEndAt = Date.now() + seconds * 1000;
    saveState();
    tickTimer();
    toast(`Descanso: ${seconds}s`);
  }

  function stopTimer() {
    state.timerEndAt = null;
    saveState();
    tickTimer();
    toast("Cronômetro parado");
  }

  function tickTimer() {
    const display = document.getElementById("timer-display");
    const alvo = document.getElementById("timer-alvo");
    if (!display || !alvo) return;

    if (!state.timerEndAt) {
      display.textContent = "00:00";
      alvo.textContent = "Parado";
      return;
    }

    const remainingMs = state.timerEndAt - Date.now();
    if (remainingMs <= 0) {
      state.timerEndAt = null;
      saveState();
      display.textContent = "00:00";
      alvo.textContent = "Tempo encerrado!";
      toast("Tempo de descanso concluído!");
      return;
    }

    const totalSec = Math.ceil(remainingMs / 1000);
    const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const sec = String(totalSec % 60).padStart(2, "0");
    display.textContent = `${min}:${sec}`;
    const horaFim = new Date(state.timerEndAt).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    alvo.textContent = `Termina às ${horaFim}`;
  }

  function renderCatalog(filtro = "") {
    const q = filtro.trim().toLowerCase();
    const container = document.getElementById("lista-catalogo");
    const counter = document.getElementById("catalogo-total");
    const datalist = document.getElementById("lista-exercicios-dl");

    if (datalist && datalist.childElementCount === 0) {
      datalist.innerHTML = EXERCICIOS_BASE.map((ex) => `<option value="${ex.nome}"></option>`).join("");
    }

    const filtrados = EXERCICIOS_BASE.filter((ex) => {
      if (!q) return true;
      return (
        ex.nome.toLowerCase().includes(q) ||
        ex.grupo.toLowerCase().includes(q) ||
        ex.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });

    if (counter) counter.textContent = `${filtrados.length} itens`;
    if (container) {
      container.innerHTML = filtrados
        .map(
          (ex) => `
          <div class="catalog-card" data-exercicio="${ex.nome}">
            <strong>${ex.nome}</strong>
            <div class="muted">${ex.grupo}</div>
          </div>`
        )
        .join("");
    }
  }

  function renderTreino() {
    const titulo = document.getElementById("treino-titulo");
    const contador = document.getElementById("treino-contador");
    const lista = document.getElementById("historico-sessao");
    const hist = document.getElementById("historico-treinos");

    if (titulo) titulo.textContent = state.sessaoAtual.titulo;
    if (contador) contador.textContent = `${state.sessaoAtual.series.length} séries`;

    if (lista) {
      lista.innerHTML = state.sessaoAtual.series.length
        ? state.sessaoAtual.series
            .map(
              (s, i) => `
              <div class="list-item">
                <span><strong>${s.exercicio}</strong> — ${s.carga} kg × ${s.reps} reps</span>
                <button type="button" class="btn danger" data-remove-serie="${i}">X</button>
              </div>`
            )
            .join("")
        : `<p class="muted">Nenhuma série registrada nesta sessão.</p>`;
    }

    if (hist) {
      hist.innerHTML = state.historicoTreinos.length
        ? state.historicoTreinos
            .slice(0, 8)
            .map(
              (t) => `
              <div class="list-item">
                <span><strong>${t.titulo}</strong> (${t.series.length} séries)</span>
                <small class="muted">${new Date(t.data).toLocaleDateString("pt-BR")}</small>
              </div>`
            )
            .join("")
        : `<p class="muted">Sem treinos finalizados ainda.</p>`;
    }
  }

  function renderMacros() {
    const lista = document.getElementById("lista-macros");
    const resumo = document.getElementById("resumo-macros");
    const totalProt = state.macros.reduce((acc, m) => acc + Number(m.proteina || 0), 0);
    const totalKcal = state.macros.reduce((acc, m) => acc + Number(m.kcal || 0), 0);

    if (resumo) {
      resumo.textContent = `${totalProt.toFixed(1)} g proteína · ${Math.round(totalKcal)} kcal`;
    }
    if (lista) {
      lista.innerHTML = state.macros.length
        ? state.macros
            .map(
              (m, i) => `
              <div class="list-item">
                <span><strong>${m.alimento}</strong> — ${m.proteina} g prot · ${m.kcal} kcal</span>
                <button type="button" class="btn danger" data-remove-macro="${i}">X</button>
              </div>`
            )
            .join("")
        : `<p class="muted">Nenhum registro hoje.</p>`;
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest(".tab-btn");
      if (tabBtn) {
        switchTab(tabBtn.dataset.tab);
        return;
      }

      const timerBtn = e.target.closest("[data-timer]");
      if (timerBtn) {
        startTimer(Number(timerBtn.dataset.timer));
        return;
      }

      const catCard = e.target.closest(".catalog-card");
      if (catCard) {
        const input = document.getElementById("input-exercicio");
        if (input) input.value = catCard.dataset.exercicio;
        switchTab("treino");
        toast(`Selecionado: ${catCard.dataset.exercicio}`);
        return;
      }

      const remSerie = e.target.closest("[data-remove-serie]");
      if (remSerie) {
        state.sessaoAtual.series.splice(Number(remSerie.dataset.removeSerie), 1);
        saveState();
        renderTreino();
        return;
      }

      const remMacro = e.target.closest("[data-remove-macro]");
      if (remMacro) {
        state.macros.splice(Number(remMacro.dataset.removeMacro), 1);
        saveState();
        renderMacros();
        return;
      }

      switch (e.target.id) {
        case "btn-iniciar-livre":
          state.sessaoAtual = { titulo: "Sessão Livre", series: [] };
          saveState();
          renderTreino();
          toast("Treino livre iniciado!");
          break;

        case "btn-carregar-ppl":
          state.sessaoAtual = {
            titulo: "Push / Pull / Legs (Elevação Pélvica)",
            series: [
              { exercicio: "Supino reto com barra", carga: 60, reps: 10 },
              { exercicio: "Puxada frontal aberta", carga: 55, reps: 10 },
              { exercicio: "Elevação pélvica com barra", carga: 100, reps: 12 }
            ]
          };
          saveState();
          renderTreino();
          toast("Modelo PPL carregado sem levantamento terra.");
          break;

        case "btn-finalizar-treino":
          if (!state.sessaoAtual.series.length) {
            toast("Adicione ao menos 1 série antes de finalizar.");
            return;
          }
          state.historicoTreinos.unshift({
            ...state.sessaoAtual,
            data: new Date().toISOString()
          });
          state.sessaoAtual = { titulo: "Sessão Livre", series: [] };
          saveState();
          renderTreino();
          toast("Treino salvo no histórico!");
          break;

        case "btn-timer-parar":
          stopTimer();
          break;

        case "btn-limpar-busca": {
          const busca = document.getElementById("input-busca-exercicio");
          if (busca) busca.value = "";
          renderCatalog("");
          break;
        }

        case "btn-export-json":
          downloadFile("cargamax-backup.json", JSON.stringify(state, null, 2), "application/json");
          toast("JSON exportado.");
          break;

        case "btn-export-csv": {
          const linhas = ["tipo,item,carga_ou_prot,reps_ou_kcal"];
          state.historicoTreinos.forEach((t) =>
            t.series.forEach((s) => linhas.push(`treino,"${s.exercicio}",${s.carga},${s.reps}`))
          );
          state.macros.forEach((m) =>
            linhas.push(`macro,"${m.alimento}",${m.proteina},${m.kcal}`)
          );
          downloadFile("cargamax-backup.csv", linhas.join("\n"), "text/csv;charset=utf-8");
          toast("CSV exportado.");
          break;
        }

        case "btn-sync-server":
          syncWithServer();
          break;

        case "btn-limpar-tudo":
          state = defaultState();
          saveState();
          renderTreino();
          renderMacros();
          toast("Dados locais apagados.");
          break;
      }
    });

    const formSerie = document.getElementById("form-serie");
    if (formSerie) {
      formSerie.addEventListener("submit", (e) => {
        e.preventDefault();
        const exercicio = document.getElementById("input-exercicio").value.trim();
        const carga = Number(document.getElementById("input-carga").value);
        const reps = Number(document.getElementById("input-reps").value);
        if (!exercicio) return;
        state.sessaoAtual.series.push({ exercicio, carga, reps });
        saveState();
        renderTreino();
        toast("Série adicionada.");
      });
    }

    const formMacro = document.getElementById("form-macro");
    if (formMacro) {
      formMacro.addEventListener("submit", (e) => {
        e.preventDefault();
        const alimento = document.getElementById("input-alimento").value.trim();
        const proteina = Number(document.getElementById("input-proteina").value);
        const kcal = Number(document.getElementById("input-kcal").value);
        if (!alimento) return;
        state.macros.unshift({ alimento, proteina, kcal });
        saveState();
        renderMacros();
        formMacro.reset();
        toast("Macro registrado.");
      });
    }

    const buscaInput = document.getElementById("input-busca-exercicio");
    if (buscaInput) {
      buscaInput.addEventListener("input", (e) => renderCatalog(e.target.value));
    }
  }

  async function syncWithServer() {
    const out = document.getElementById("debug-output");
    const status = document.getElementById("status-conexao");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (out) out.textContent = JSON.stringify(data, null, 2);
      if (status) status.textContent = "Sincronizado com Python (:8000)";
      toast("Sincronizado com o servidor Python!");
    } catch (err) {
      if (out) out.textContent = `Servidor Python indisponível (${err.message}). Dados mantidos no localStorage.`;
      toast("Modo offline ativo (localStorage).");
    }
  }

  renderCatalog();
  renderTreino();
  renderMacros();
  bindEvents();
  tickTimer();
  timerInterval = setInterval(tickTimer, 500);
  window.addEventListener("beforeunload", () => clearInterval(timerInterval));
})();
