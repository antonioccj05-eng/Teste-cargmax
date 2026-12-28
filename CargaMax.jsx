import React, { useState, useEffect, useMemo } from 'react';
import {
  Dumbbell,
  Timer,
  Utensils,
  History,
  User,
  Search,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  ChevronRight,
  Flame,
  BookOpen,
  Check,
  Activity
} from 'lucide-react';

// Simplificação geométrica do logo CargaMax (sem linha dupla fina para alta legibilidade)
const CargaMaxLogo = ({ size = 32, showText = true }) => (
  <div className="flex items-center gap-2.5 select-none">
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#0F141C" stroke="#1E2633" strokeWidth="2" />
      <path
        d="M32 10L51 21V28.5L44 24.5L32 17.5L20 24.5V39.5L32 46.5L44 39.5V35.5L51 31.5V43L32 54L13 43V21L32 10Z"
        fill="#1E2633"
      />
      <path
        d="M24 31L30 37L48 19"
        stroke="#2563EB"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {showText && (
      <span className="text-xl font-bold tracking-tight text-white">
        Carga<span className="text-blue-500">Max</span>
      </span>
    )}
  </div>
);

// Biblioteca com 100 exercícios distintos
const EXERCICIOS_BASE = [
  // Glúteos & Posterior (15)
  { id: 1, nome: 'Elevação Pélvica na Barra', grupo: 'Glúteos', equipamento: 'Barra Livre' },
  { id: 2, nome: 'Elevação Pélvica na Máquina', grupo: 'Glúteos', equipamento: 'Máquina' },
  { id: 3, nome: 'Elevação Pélvica Unilateral', grupo: 'Glúteos', equipamento: 'Halteres' },
  { id: 4, nome: 'Cadeira Abdutora', grupo: 'Glúteos', equipamento: 'Máquina' },
  { id: 5, nome: 'Glúteo no Cabo (Coice)', grupo: 'Glúteos', equipamento: 'Cabo' },
  { id: 6, nome: 'Mesa Flexora', grupo: 'Posterior', equipamento: 'Máquina' },
  { id: 7, nome: 'Cadeira Flexora', grupo: 'Posterior', equipamento: 'Máquina' },
  { id: 8, nome: 'Flexora em Pé Unilateral', grupo: 'Posterior', equipamento: 'Máquina' },
  { id: 9, nome: 'Stiff', grupo: 'Posterior', equipamento: 'Barra Livre' },
  { id: 10, nome: 'Bom Dia no Smith', grupo: 'Posterior', equipamento: 'Smith' },
  { id: 11, nome: 'Step Up no Banco', grupo: 'Glúteos', equipamento: 'Halteres' },
  { id: 12, nome: 'Abdução no Cabo', grupo: 'Glúteos', equipamento: 'Cabo' },
  { id: 13, nome: 'Cadeira Abdutora Inclinada', grupo: 'Glúteos', equipamento: 'Máquina' },
  { id: 14, nome: 'Ponte Glútea com Isometria', grupo: 'Glúteos', equipamento: 'Peso Corporal' },
  { id: 15, nome: 'Flexora Nórdica Assistida', grupo: 'Posterior', equipamento: 'Peso Corporal' },

  // Quadríceps (15)
  { id: 16, nome: 'Leg Press', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 17, nome: 'Leg Press Horizontal', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 18, nome: 'Agachamento Hack', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 19, nome: 'Agachamento no Smith', grupo: 'Quadríceps', equipamento: 'Smith' },
  { id: 20, nome: 'Agachamento Livre na Barra', grupo: 'Quadríceps', equipamento: 'Barra Livre' },
  { id: 21, nome: 'Agachamento Búlgaro', grupo: 'Quadríceps', equipamento: 'Halteres' },
  { id: 22, nome: 'Agachamento Taça (Goblet)', grupo: 'Quadríceps', equipamento: 'Halteres' },
  { id: 23, nome: 'Cadeira Extensora', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 24, nome: 'Cadeira Extensora Unilateral', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 25, nome: 'Afundo no Smith', grupo: 'Quadríceps', equipamento: 'Smith' },
  { id: 26, nome: 'Passada com Halteres', grupo: 'Quadríceps', equipamento: 'Halteres' },
  { id: 27, nome: 'Leg Press 45° Pés Baixos', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 28, nome: 'Agachamento Sissy na Máquina', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 29, nome: 'Cadeira Adutora', grupo: 'Quadríceps', equipamento: 'Máquina' },
  { id: 30, nome: 'Hack Invertido', grupo: 'Quadríceps', equipamento: 'Máquina' },

  // Peito (15)
  { id: 31, nome: 'Supino Reto com Barra', grupo: 'Peito', equipamento: 'Barra Livre' },
  { id: 32, nome: 'Supino Reto com Halteres', grupo: 'Peito', equipamento: 'Halteres' },
  { id: 33, nome: 'Supino Inclinado com Halteres', grupo: 'Peito', equipamento: 'Halteres' },
  { id: 34, nome: 'Supino Inclinado na Máquina', grupo: 'Peito', equipamento: 'Máquina' },
  { id: 35, nome: 'Supino Declinado na Máquina', grupo: 'Peito', equipamento: 'Máquina' },
  { id: 36, nome: 'Crucifixo na Máquina (Peck Deck)', grupo: 'Peito', equipamento: 'Máquina' },
  { id: 37, nome: 'Crucifixo Inclinado com Halteres', grupo: 'Peito', equipamento: 'Halteres' },
  { id: 38, nome: 'Crucifixo Inclinado no Cabo', grupo: 'Peito', equipamento: 'Cabo' },
  { id: 39, nome: 'Crossover Polia Alta', grupo: 'Peito', equipamento: 'Cabo' },
  { id: 40, nome: 'Crossover Polia Média', grupo: 'Peito', equipamento: 'Cabo' },
  { id: 41, nome: 'Crossover Polia Baixa', grupo: 'Peito', equipamento: 'Cabo' },
  { id: 42, nome: 'Supino Articulado Reto', grupo: 'Peito', equipamento: 'Máquina' },
  { id: 43, nome: 'Supino no Smith', grupo: 'Peito', equipamento: 'Smith' },
  { id: 44, nome: 'Flexão de Braços Tradicional', grupo: 'Peito', equipamento: 'Peso Corporal' },
  { id: 45, nome: 'Mergulho nas Paralelas (Peito)', grupo: 'Peito', equipamento: 'Peso Corporal' },

  // Costas (15)
  { id: 46, nome: 'Puxada na Frente com Polia Alta', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 47, nome: 'Puxada Frontal Triângulo', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 48, nome: 'Puxada Supinada', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 49, nome: 'Puxada Horizontal com Barra', grupo: 'Costas', equipamento: 'Barra Livre' },
  { id: 50, nome: 'Remada Unilateral (Serrote)', grupo: 'Costas', equipamento: 'Halteres' },
  { id: 51, nome: 'Remada Baixa', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 52, nome: 'Remada Cavalinho na Máquina', grupo: 'Costas', equipamento: 'Máquina' },
  { id: 53, nome: 'Remada Articulada Aberta', grupo: 'Costas', equipamento: 'Máquina' },
  { id: 54, nome: 'Remada Articulada Neutra', grupo: 'Costas', equipamento: 'Máquina' },
  { id: 55, nome: 'Pulldown na Polia Alta', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 56, nome: 'Pullover com Halter', grupo: 'Costas', equipamento: 'Halteres' },
  { id: 57, nome: 'Barra Fixa no Graviton', grupo: 'Costas', equipamento: 'Máquina' },
  { id: 58, nome: 'Remada Peito Apoiado Halteres', grupo: 'Costas', equipamento: 'Halteres' },
  { id: 59, nome: 'Face Pull na Corda', grupo: 'Costas', equipamento: 'Cabo' },
  { id: 60, nome: 'Encolhimento com Halteres', grupo: 'Costas', equipamento: 'Halteres' },

  // Ombros (12)
  { id: 61, nome: 'Desenvolvimento Halteres', grupo: 'Ombros', equipamento: 'Halteres' },
  { id: 62, nome: 'Desenvolvimento na Máquina', grupo: 'Ombros', equipamento: 'Máquina' },
  { id: 63, nome: 'Desenvolvimento Arnold', grupo: 'Ombros', equipamento: 'Halteres' },
  { id: 64, nome: 'Elevação Lateral', grupo: 'Ombros', equipamento: 'Halteres' },
  { id: 65, nome: 'Elevação Lateral na Polia', grupo: 'Ombros', equipamento: 'Cabo' },
  { id: 66, nome: 'Elevação Lateral na Máquina', grupo: 'Ombros', equipamento: 'Máquina' },
  { id: 67, nome: 'Elevação Frontal com Halteres', grupo: 'Ombros', equipamento: 'Halteres' },
  { id: 68, nome: 'Elevação Frontal na Corda', grupo: 'Ombros', equipamento: 'Cabo' },
  { id: 69, nome: 'Crucifixo Invertido', grupo: 'Ombros', equipamento: 'Máquina' },
  { id: 70, nome: 'Crucifixo Inverso com Halteres', grupo: 'Ombros', equipamento: 'Halteres' },
  { id: 71, nome: 'Remada Alta na Polia', grupo: 'Ombros', equipamento: 'Cabo' },
  { id: 72, nome: 'Desenvolvimento no Smith', grupo: 'Ombros', equipamento: 'Smith' },

  // Bíceps (10)
  { id: 73, nome: 'Rosca Direta na Barra W', grupo: 'Bíceps', equipamento: 'Barra Livre' },
  { id: 74, nome: 'Rosca Alternada', grupo: 'Bíceps', equipamento: 'Halteres' },
  { id: 75, nome: 'Rosca Martelo', grupo: 'Bíceps', equipamento: 'Halteres' },
  { id: 76, nome: 'Rosca Scott na Máquina', grupo: 'Bíceps', equipamento: 'Máquina' },
  { id: 77, nome: 'Rosca Scott com Barra W', grupo: 'Bíceps', equipamento: 'Barra Livre' },
  { id: 78, nome: 'Rosca Inclinada Banco 45°', grupo: 'Bíceps', equipamento: 'Halteres' },
  { id: 79, nome: 'Rosca na Polia Baixa Barra Reta', grupo: 'Bíceps', equipamento: 'Cabo' },
  { id: 80, nome: 'Rosca Martelo na Corda', grupo: 'Bíceps', equipamento: 'Cabo' },
  { id: 81, nome: 'Rosca Concentrada', grupo: 'Bíceps', equipamento: 'Halteres' },
  { id: 82, nome: 'Rosca Spider', grupo: 'Bíceps', equipamento: 'Halteres' },

  // Tríceps (10)
  { id: 83, nome: 'Tríceps Pulley Corda', grupo: 'Tríceps', equipamento: 'Cabo' },
  { id: 84, nome: 'Tríceps Pulley Barra V', grupo: 'Tríceps', equipamento: 'Cabo' },
  { id: 85, nome: 'Tríceps Testa', grupo: 'Tríceps', equipamento: 'Barra Livre' },
  { id: 86, nome: 'Tríceps Francês', grupo: 'Tríceps', equipamento: 'Halteres' },
  { id: 87, nome: 'Tríceps Francês na Corda', grupo: 'Tríceps', equipamento: 'Cabo' },
  { id: 88, nome: 'Tríceps Coice na Polia', grupo: 'Tríceps', equipamento: 'Cabo' },
  { id: 89, nome: 'Tríceps na Máquina', grupo: 'Tríceps', equipamento: 'Máquina' },
  { id: 90, nome: 'Mergulho no Banco', grupo: 'Tríceps', equipamento: 'Peso Corporal' },
  { id: 91, nome: 'Supino Fechado no Smith', grupo: 'Tríceps', equipamento: 'Smith' },
  { id: 92, nome: 'Tríceps Unilateral na Polia', grupo: 'Tríceps', equipamento: 'Cabo' },

  // Panturrilha & Core (8)
  { id: 93, nome: 'Panturrilha em Pé', grupo: 'Panturrilha', equipamento: 'Máquina' },
  { id: 94, nome: 'Panturrilha Sentado', grupo: 'Panturrilha', equipamento: 'Máquina' },
  { id: 95, nome: 'Panturrilha no Leg Press 45°', grupo: 'Panturrilha', equipamento: 'Máquina' },
  { id: 96, nome: 'Abdominal Supra na Polia', grupo: 'Core', equipamento: 'Cabo' },
  { id: 97, nome: 'Abdominal Infra na Paralela', grupo: 'Core', equipamento: 'Peso Corporal' },
  { id: 98, nome: 'Prancha Isométrica', grupo: 'Core', equipamento: 'Peso Corporal' },
  { id: 99, nome: 'Abdominal', grupo: 'Core', equipamento: 'Máquina' },
  { id: 100, nome: 'Giro Russo com Anilha', grupo: 'Core', equipamento: 'Peso Livre' }
];

// Nova Planilha de Treinos Recomendados (Upper A, Upper B, Lower A, Lower B)
const DIVISOES_PRONTAS = [
  {
    id: 'upper-a',
    nome: 'Upper A',
    tag: 'Superiores',
    duracao: '55 min',
    exercicios: [
      { id: 32, nome: 'Supino reto com halteres (49)', series: 3, reps: '8', carga: 24 },
      { id: 33, nome: 'Supino inclinado com halteres (51)', series: 3, reps: '8', carga: 20 },
      { id: 46, nome: 'Puxada na frente com polia alta (61)', series: 3, reps: '8', carga: 55 },
      { id: 51, nome: 'Remada baixa (65)', series: 3, reps: '8', carga: 50 },
      { id: 64, nome: 'Elevação lateral (28)', series: 3, reps: '8', carga: 10 },
      { id: 74, nome: 'Rosca alternada (2)', series: 3, reps: '8', carga: 12 },
      { id: 85, nome: 'Tríceps testa (16)', series: 3, reps: '8', carga: 20 },
      { id: 99, nome: 'Abdominal (110)', series: 2, reps: '10', carga: 30 }
    ]
  },
  {
    id: 'upper-b',
    nome: 'Upper B',
    tag: 'Superiores',
    duracao: '55 min',
    exercicios: [
      { id: 49, nome: 'Puxada horizontal com barra (67)', series: 3, reps: '8', carga: 50 },
      { id: 51, nome: 'Remada baixa (65)', series: 3, reps: '8', carga: 50 },
      { id: 61, nome: 'Desenvolvimento halteres (26)', series: 3, reps: '8', carga: 18 },
      { id: 69, nome: 'Crucifixo invertido (40)', series: 3, reps: '8', carga: 35 },
      { id: 37, nome: 'Crucifixo inclinado com halteres (52)', series: 3, reps: '8', carga: 14 },
      { id: 75, nome: 'Rosca martelo (4)', series: 3, reps: '8', carga: 12 },
      { id: 86, nome: 'Tríceps francês (19)', series: 3, reps: '8', carga: 16 },
      { id: 99, nome: 'Abdominal (110)', series: 2, reps: '10', carga: 30 }
    ]
  },
  {
    id: 'lower-a',
    nome: 'Lower A',
    tag: 'Inferiores',
    duracao: '50 min',
    exercicios: [
      { id: 16, nome: 'Leg press (83)', series: 3, reps: '8', carga: 140 },
      { id: 23, nome: 'Cadeira extensora (85)', series: 3, reps: '8', carga: 50 },
      { id: 7, nome: 'Cadeira flexora (88)', series: 3, reps: '8', carga: 45 },
      { id: 29, nome: 'Cadeira adutora (91)', series: 3, reps: '8', carga: 50 },
      { id: 94, nome: 'Panturrilha sentado', series: 3, reps: '8', carga: 40 },
      { id: 93, nome: 'Panturrilha em pé (92)', series: 3, reps: '8', carga: 60 }
    ]
  },
  {
    id: 'lower-b',
    nome: 'Lower B',
    tag: 'Inferiores',
    duracao: '50 min',
    exercicios: [
      { id: 16, nome: 'Leg press (83)', series: 3, reps: '8', carga: 140 },
      { id: 9, nome: 'Stiff (82)', series: 3, reps: '8', carga: 50 },
      { id: 7, nome: 'Cadeira flexora (88)', series: 3, reps: '8', carga: 45 },
      { id: 4, nome: 'Cadeira abdutora (106)', series: 3, reps: '8', carga: 55 },
      { id: 94, nome: 'Panturrilha sentado', series: 3, reps: '8', carga: 40 },
      { id: 93, nome: 'Panturrilha em pé (92)', series: 3, reps: '8', carga: 60 }
    ]
  }
];

const REFEICOES_RAPIDAS = [
  { nome: 'Frango grelhado + Arroz + Brócolis', kcal: 480, p: 45, c: 52, g: 8 },
  { nome: 'Whey Protein + Banana + Aveia', kcal: 320, p: 30, c: 42, g: 4 },
  { nome: 'Ovos mexidos (3) + Pão integral', kcal: 390, p: 24, c: 32, g: 18 },
  { nome: 'Patinho moído + Batata doce', kcal: 440, p: 38, c: 44, g: 11 }
];

export default function CargaMax() {
  const [abaAtiva, setAbaAtiva] = useState('divisoes');
  const [buscaExercicio, setBuscaExercicio] = useState('');
  const [filtroGrupo, setFiltroGrupo] = useState('Todos');

  // Cronômetro de Descanso (padrão 01:30 = 90s)
  const [tempoRestante, setTempoRestante] = useState(90);
  const [tempoBase, setTempoBase] = useState(90);
  const [timerRodando, setTimerRodando] = useState(false);

  // Estados persistidos em localStorage
  const [treinoAtivo, setTreinoAtivo] = useState(() => {
    const salvo = localStorage.getItem('cargamax_treino_ativo');
    return salvo ? JSON.parse(salvo) : null;
  });

  const [historico, setHistorico] = useState(() => {
    const salvo = localStorage.getItem('cargamax_historico');
    return salvo ? JSON.parse(salvo) : [];
  });

  const [refeicoes, setRefeicoes] = useState(() => {
    const salvo = localStorage.getItem('cargamax_refeicoes');
    return salvo ? JSON.parse(salvo) : [];
  });

  const [perfil, setPerfil] = useState(() => {
    const salvo = localStorage.getItem('cargamax_perfil');
    return salvo
      ? JSON.parse(salvo)
      : {
          nome: 'Atleta CargaMax',
          objetivo: 'Hipertrofia & Progressão',
          metaKcal: 2400,
          metaProt: 170,
          metaCarb: 260,
          metaGord: 70
        };
  });

  // Form nova refeição
  const [novaRefeicao, setNovaRefeicao] = useState({ nome: '', kcal: '', p: '', c: '', g: '' });

  // Persistência
  useEffect(() => {
    localStorage.setItem('cargamax_treino_ativo', JSON.stringify(treinoAtivo));
  }, [treinoAtivo]);

  useEffect(() => {
    localStorage.setItem('cargamax_historico', JSON.stringify(historico));
  }, [historico]);

  useEffect(() => {
    localStorage.setItem('cargamax_refeicoes', JSON.stringify(refeicoes));
  }, [refeicoes]);

  useEffect(() => {
    localStorage.setItem('cargamax_perfil', JSON.stringify(perfil));
  }, [perfil]);

  // Lógica do Timer
  useEffect(() => {
    if (!timerRodando) return;
    if (tempoRestante <= 0) {
      setTimerRodando(false);
      return;
    }
    const id = setInterval(() => {
      setTempoRestante((t) => t - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRodando, tempoRestante]);

  const formatarTempo = (segundos) => {
    const m = Math.floor(segundos / 60).toString().padStart(2, '0');
    const s = (segundos % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const ajustarTimer = (delta) => {
    setTempoRestante((prev) => Math.max(0, prev + delta));
    if (!timerRodando) setTempoBase((prev) => Math.max(15, prev + delta));
  };

  const iniciarDivisao = (divisao) => {
    const exerciciosFormatados = divisao.exercicios.map((ex) => {
      const info = EXERCICIOS_BASE.find((e) => e.id === ex.id);
      return {
        id: ex.id,
        nome: ex.nome || info?.nome || 'Exercício',
        grupo: info?.grupo || '',
        series: Array.from({ length: ex.series }, (_, idx) => ({
          numero: idx + 1,
          reps: ex.reps,
          carga: ex.carga,
          concluida: false
        }))
      };
    });

    setTreinoAtivo({
      id: Date.now(),
      nome: divisao.nome,
      iniciadoEm: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      exercicios: exerciciosFormatados
    });
    setAbaAtiva('painel');
  };

  const alternarSerie = (exIdx, serieIdx) => {
    setTreinoAtivo((prev) => {
      const copy = { ...prev };
      copy.exercicios = prev.exercicios.map((ex, i) => {
        if (i !== exIdx) return ex;
        return {
          ...ex,
          series: ex.series.map((s, j) => (j === serieIdx ? { ...s, concluida: !s.concluida } : s))
        };
      });
      return copy;
    });
  };

  const atualizarCargaSerie = (exIdx, serieIdx, valor) => {
    setTreinoAtivo((prev) => {
      const copy = { ...prev };
      copy.exercicios = prev.exercicios.map((ex, i) => {
        if (i !== exIdx) return ex;
        return {
          ...ex,
          series: ex.series.map((s, j) => (j === serieIdx ? { ...s, carga: Number(valor) || 0 } : s))
        };
      });
      return copy;
    });
  };

  const volumeTotalAtivo = useMemo(() => {
    if (!treinoAtivo) return 0;
    return treinoAtivo.exercicios.reduce((acc, ex) => {
      return (
        acc +
        ex.series.reduce((sAcc, s) => {
          if (!s.concluida) return sAcc;
          const repsNum = parseInt(String(s.reps).split('-')[0], 10) || 8;
          return sAcc + s.carga * repsNum;
        }, 0)
      );
    }, 0);
  }, [treinoAtivo]);

  const finalizarTreino = () => {
    if (!treinoAtivo) return;
    const novoRegistro = {
      id: Date.now(),
      nome: treinoAtivo.nome,
      data: new Date().toLocaleDateString('pt-BR'),
      volume: volumeTotalAtivo,
      seriesConcluidas: treinoAtivo.exercicios.reduce(
        (acc, ex) => acc + ex.series.filter((s) => s.concluida).length,
        0
      )
    };
    setHistorico((prev) => [novoRegistro, ...prev]);
    setTreinoAtivo(null);
  };

  const totaisMacros = useMemo(() => {
    return refeicoes.reduce(
      (acc, r) => ({
        kcal: acc.kcal + Number(r.kcal || 0),
        p: acc.p + Number(r.p || 0),
        c: acc.c + Number(r.c || 0),
        g: acc.g + Number(r.g || 0)
      }),
      { kcal: 0, p: 0, c: 0, g: 0 }
    );
  }, [refeicoes]);

  const adicionarRefeicao = (ref) => {
    const item = ref || {
      nome: novaRefeicao.nome.trim() || 'Refeição registrada',
      kcal: Number(novaRefeicao.kcal) || 0,
      p: Number(novaRefeicao.p) || 0,
      c: Number(novaRefeicao.c) || 0,
      g: Number(novaRefeicao.g) || 0
    };
    setRefeicoes((prev) => [
      { ...item, id: Date.now(), hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) },
      ...prev
    ]);
    if (!ref) setNovaRefeicao({ nome: '', kcal: '', p: '', c: '', g: '' });
  };

  const grupos = ['Todos', ...new Set(EXERCICIOS_BASE.map((e) => e.grupo))];
  const exerciciosFiltrados = EXERCICIOS_BASE.filter((e) => {
    const matchGrupo = filtroGrupo === 'Todos' || e.grupo === filtroGrupo;
    const matchBusca = e.nome.toLowerCase().includes(buscaExercicio.toLowerCase());
    return matchGrupo && matchBusca;
  });

  const progressoTimer = tempoBase > 0 ? Math.min(100, (tempoRestante / tempoBase) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#090B0F] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex md:w-64 flex-col border-r border-[#1E2633] bg-[#0B0E14] p-5 sticky top-0 h-screen">
        <div className="mb-8">
          <CargaMaxLogo />
          <p className="text-xs text-slate-400 mt-2">Progressão de carga e macros no mesmo painel.</p>
        </div>

        <nav className="flex-1 space-y-1.5">
          {[
            { id: 'divisoes', label: 'Treinos Recomendados', icon: Dumbbell },
            { id: 'painel', label: 'Painel & Treino', icon: Activity },
            { id: 'biblioteca', label: 'Biblioteca (100)', icon: BookOpen },
            { id: 'dieta', label: 'Dieta & Macros', icon: Utensils },
            { id: 'historico', label: 'Histórico', icon: History },
            { id: 'perfil', label: 'Meu Perfil & Metas', icon: User }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setAbaAtiva(id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                abaAtiva === id
                  ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                  : 'text-slate-400 hover:bg-[#131922] hover:text-slate-200 border border-transparent'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-[#1E2633]">
          <div className="rounded-xl bg-[#0F141C] border border-[#1E2633] p-3">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Cronômetro</span>
              <span className="font-mono text-blue-400">{formatarTempo(tempoRestante)}</span>
            </div>
            <div className="flex gap-1.5 mt-2">
              <button
                onClick={() => setTimerRodando((r) => !r)}
                className="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center justify-center gap-1"
              >
                {timerRodando ? <Pause size={13} /> : <Play size={13} />}
                {timerRodando ? 'Pausar' : 'Iniciar'}
              </button>
              <button
                onClick={() => {
                  setTimerRodando(false);
                  setTempoRestante(90);
                  setTempoBase(90);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#1E2633] hover:bg-slate-700 text-slate-300 text-xs"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Header Mobile */}
      <header className="md:hidden flex items-center justify-between px-4 py-3.5 border-b border-[#1E2633] bg-[#0B0E14] sticky top-0 z-20">
        <CargaMaxLogo size={28} />
        <button
          onClick={() => setAbaAtiva('perfil')}
          className="p-2 rounded-lg bg-[#0F141C] border border-[#1E2633] text-slate-300"
        >
          <User size={18} />
        </button>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto pb-24 md:pb-8">
        {/* ABA: TREINOS RECOMENDADOS (Upper A, Upper B, Lower A, Lower B) */}
        {abaAtiva === 'divisoes' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Divisões de Treino Recomendadas</h1>
              <p className="text-sm text-slate-400 mt-1">
                Selecione uma divisão para iniciar sua sessão
              </p>
              <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-[#0F141C] border border-[#1E2633] text-xs text-slate-300">
                <span className="font-semibold text-white">4</span> Divisões Ativas ·{' '}
                <span className="font-semibold text-white">100</span> Exercícios
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DIVISOES_PRONTAS.map((div) => (
                <div key={div.id} className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <h2 className="text-lg font-semibold text-white">{div.nome}</h2>
                      <span className="text-[11px] font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded-full">
                        {div.nome}
                      </span>
                    </div>
                    <ul className="space-y-2 mb-5">
                      {div.exercicios.map((ex, idx) => (
                        <li key={`${div.id}-${ex.id}-${idx}`} className="flex items-center justify-between text-sm text-slate-300">
                          <span className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-slate-500" />
                            <span className="font-mono text-xs text-slate-400">{ex.series}x{ex.reps}</span>
                            <span>{ex.nome}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => iniciarDivisao(div)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition"
                  >
                    <Play size={14} /> Iniciar treino
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA: PAINEL */}
        {abaAtiva === 'painel' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  Progressão de carga e macros no mesmo painel.
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Divisões Upper/Lower prontas, cronômetro de descanso integrado e controle diário de macros.
                </p>
              </div>
              {!treinoAtivo && (
                <div className="flex gap-2.5 shrink-0">
                  <button
                    onClick={() => setAbaAtiva('divisoes')}
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
                  >
                    Treinos Recomendados
                  </button>
                  <button
                    onClick={() => setAbaAtiva('biblioteca')}
                    className="px-4 py-2.5 rounded-xl bg-[#0F141C] hover:bg-[#171E2B] border border-[#1E2633] text-slate-200 text-sm font-medium transition"
                  >
                    Explorar 100 exercícios
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Treino Ativo / Empty State */}
              <div className="lg:col-span-2 bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5">
                {!treinoAtivo ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto text-blue-400">
                      <Dumbbell size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-white">Nenhum treino ativo</h2>
                      <p className="text-sm text-slate-400 max-w-md mx-auto mt-1">
                        Sem sessão em andamento. Escolha uma divisão Upper/Lower para registrar séries e cargas.
                      </p>
                    </div>
                    <button
                      onClick={() => setAbaAtiva('divisoes')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
                    >
                      Iniciar divisão <ChevronRight size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E2633]">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full mb-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Treino em andamento · {treinoAtivo.iniciadoEm}
                        </span>
                        <h2 className="text-lg font-semibold text-white">{treinoAtivo.nome}</h2>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs text-slate-400">Volume concluído</div>
                          <div className="text-base font-bold text-blue-400">{volumeTotalAtivo.toLocaleString('pt-BR')} kg</div>
                        </div>
                        <button
                          onClick={finalizarTreino}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition"
                        >
                          Finalizar
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {treinoAtivo.exercicios.map((ex, exIdx) => (
                        <div key={`${ex.id}-${exIdx}`} className="rounded-xl bg-[#090B0F] border border-[#1E2633] p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-medium text-white text-sm">{ex.nome}</h3>
                            <span className="text-xs text-slate-400">{ex.grupo}</span>
                          </div>
                          <div className="space-y-2">
                            {ex.series.map((s, sIdx) => (
                              <div
                                key={s.numero}
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg border text-sm transition ${
                                  s.concluida
                                    ? 'bg-blue-600/10 border-blue-500/30 text-blue-100'
                                    : 'bg-[#0F141C] border-[#1E2633] text-slate-300'
                                }`}
                              >
                                <span className="w-6 text-xs text-slate-400 font-mono">#{s.numero}</span>
                                <span className="flex-1 text-xs text-slate-400">{s.reps} reps</span>
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="number"
                                    value={s.carga}
                                    onChange={(e) => atualizarCargaSerie(exIdx, sIdx, e.target.value)}
                                    className="w-16 bg-[#090B0F] border border-[#1E2633] rounded-md px-2 py-1 text-right text-white text-xs font-mono focus:outline-none focus:border-blue-500"
                                  />
                                  <span className="text-xs text-slate-500">kg</span>
                                </div>
                                <button
                                  onClick={() => alternarSerie(exIdx, sIdx)}
                                  className={`p-1.5 rounded-lg transition ${
                                    s.concluida
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-[#1E2633] text-slate-400 hover:text-white'
                                  }`}
                                >
                                  <Check size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Cronômetro de Descanso */}
              <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5 flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Timer size={16} className="text-blue-400" /> Cronômetro de Descanso
                  </h2>
                  <span className="text-xs text-slate-500">Padrão 01:30</span>
                </div>

                <div className="relative w-44 h-44 my-6 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" stroke="#1E2633" strokeWidth="6" fill="none" />
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      stroke="#2563EB"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="276.46"
                      strokeDashoffset={276.46 * (1 - progressoTimer / 100)}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <div className="text-4xl font-mono font-bold text-white tracking-tight">
                      {formatarTempo(tempoRestante)}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {timerRodando ? 'Descansando...' : 'Pronto para iniciar'}
                    </div>
                  </div>
                </div>

                <div className="w-full space-y-2.5">
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => ajustarTimer(-15)}
                      className="py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] hover:border-slate-600 text-xs font-medium text-slate-300"
                    >
                      -15s
                    </button>
                    <button
                      onClick={() => ajustarTimer(15)}
                      className="py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] hover:border-slate-600 text-xs font-medium text-slate-300"
                    >
                      +15s
                    </button>
                    <button
                      onClick={() => {
                        setTimerRodando(false);
                        setTempoRestante(0);
                      }}
                      className="py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] hover:border-slate-600 text-xs font-medium text-slate-300"
                    >
                      Pular
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setTimerRodando((r) => !r)}
                      className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition"
                    >
                      {timerRodando ? <Pause size={16} /> : <Play size={16} />}
                      {timerRodando ? 'Pausar' : 'Iniciar descanso'}
                    </button>
                    <button
                      onClick={() => {
                        setTimerRodando(false);
                        setTempoRestante(90);
                        setTempoBase(90);
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-[#1E2633] hover:bg-slate-700 text-slate-300 transition"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                  <p className="text-[11px] text-center text-slate-500">
                    Descanso padrão de 01:30 — ajuste conforme a intensidade da série.
                  </p>
                </div>
              </div>
            </div>

            {/* Resumo Dieta & Macros */}
            <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <Flame size={18} className="text-blue-400" /> Dieta & Macros de Hoje
                </h2>
                <button
                  onClick={() => setAbaAtiva('dieta')}
                  className="text-xs font-medium text-blue-400 hover:text-blue-300"
                >
                  Registrar refeição →
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Calorias', valor: `${totaisMacros.kcal}`, meta: `${perfil.metaKcal} kcal`, cor: 'bg-blue-500', pct: (totaisMacros.kcal / perfil.metaKcal) * 100 },
                  { label: 'Proteína', valor: `${totaisMacros.p}g`, meta: `${perfil.metaProt}g`, cor: 'bg-sky-500', pct: (totaisMacros.p / perfil.metaProt) * 100 },
                  { label: 'Carboidratos', valor: `${totaisMacros.c}g`, meta: `${perfil.metaCarb}g`, cor: 'bg-indigo-500', pct: (totaisMacros.c / perfil.metaCarb) * 100 },
                  { label: 'Gorduras', valor: `${totaisMacros.g}g`, meta: `${perfil.metaGord}g`, cor: 'bg-slate-400', pct: (totaisMacros.g / perfil.metaGord) * 100 }
                ].map((m) => (
                  <div key={m.label} className="rounded-xl bg-[#090B0F] border border-[#1E2633] p-4">
                    <div className="text-xs text-slate-400">{m.label}</div>
                    <div className="text-xl font-bold text-white mt-1">{m.valor}</div>
                    <div className="w-full h-1.5 bg-[#1E2633] rounded-full mt-2.5 overflow-hidden">
                      <div className={`h-full ${m.cor} rounded-full`} style={{ width: `${Math.min(100, m.pct || 0)}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1.5">Meta: {m.meta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ABA: BIBLIOTECA (100 EXERCÍCIOS) */}
        {abaAtiva === 'biblioteca' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-bold text-white">Biblioteca Principal (100 Exercícios)</h1>
              <p className="text-sm text-slate-400 mt-1">
                Pesquise por nome ou filtre por grupo muscular.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Buscar exercício..."
                  value={buscaExercicio}
                  onChange={(e) => setBuscaExercicio(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F141C] border border-[#1E2633] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {grupos.map((g) => (
                  <button
                    key={g}
                    onClick={() => setFiltroGrupo(g)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition ${
                      filtroGrupo === g
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-[#0F141C] text-slate-400 border-[#1E2633] hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {exerciciosFiltrados.map((ex) => (
                <div key={ex.id} className="bg-[#0F141C] border border-[#1E2633] rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-white">{ex.nome}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{ex.grupo} · {ex.equipamento}</div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">#{String(ex.id).padStart(3, '0')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA: DIETA & MACROS */}
        {abaAtiva === 'dieta' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Dieta & Macros de Hoje</h1>
              <p className="text-sm text-slate-400 mt-1">
                Registre suas refeições para acompanhar calorias, proteína, carboidratos e gorduras.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5 space-y-4">
                <h2 className="text-base font-semibold text-white">Nova Refeição</h2>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nome da refeição (ex.: Almoço)"
                    value={novaRefeicao.nome}
                    onChange={(e) => setNovaRefeicao({ ...novaRefeicao, nome: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090B0F] border border-[#1E2633] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { k: 'kcal', p: 'kcal' },
                      { k: 'p', p: 'Prot (g)' },
                      { k: 'c', p: 'Carb (g)' },
                      { k: 'g', p: 'Gord (g)' }
                    ].map((f) => (
                      <input
                        key={f.k}
                        type="number"
                        placeholder={f.p}
                        value={novaRefeicao[f.k]}
                        onChange={(e) => setNovaRefeicao({ ...novaRefeicao, [f.k]: e.target.value })}
                        className="px-3 py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => adicionarRefeicao()}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition"
                  >
                    <Plus size={16} /> Registrar refeição
                  </button>
                </div>

                <div className="pt-3 border-t border-[#1E2633]">
                  <p className="text-xs text-slate-400 mb-2">Atalhos rápidos:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {REFEICOES_RAPIDAS.map((r) => (
                      <button
                        key={r.nome}
                        onClick={() => adicionarRefeicao(r)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] hover:border-blue-500/40 text-left text-xs transition"
                      >
                        <span className="text-slate-200">{r.nome}</span>
                        <span className="text-blue-400 font-mono">{r.kcal} kcal</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-5">
                <h2 className="text-base font-semibold text-white mb-4">Registros de hoje</h2>
                {refeicoes.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Utensils size={28} className="mx-auto text-slate-600" />
                    <p className="text-sm text-slate-400">Seu diário de hoje ainda está em branco.</p>
                    <p className="text-xs text-slate-500">Use o formulário ou um atalho ao lado para adicionar.</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {refeicoes.map((r) => (
                      <div key={r.id} className="flex items-center justify-between p-3.5 rounded-xl bg-[#090B0F] border border-[#1E2633]">
                        <div>
                          <div className="text-sm font-medium text-white">{r.nome}</div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {r.kcal} kcal · P {r.p}g · C {r.c}g · G {r.g}g · {r.hora}
                          </div>
                        </div>
                        <button
                          onClick={() => setRefeicoes((prev) => prev.filter((item) => item.id !== r.id))}
                          className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ABA: HISTÓRICO */}
        {abaAtiva === 'historico' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-bold text-white">Histórico de Treinos</h1>
              <p className="text-sm text-slate-400 mt-1">Acompanhe suas sessões finalizadas e volume total.</p>
            </div>
            {historico.length === 0 ? (
              <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-12 text-center space-y-3">
                <History size={28} className="mx-auto text-slate-600" />
                <p className="text-sm text-slate-300 font-medium">Nenhum treino finalizado ainda.</p>
                <button
                  onClick={() => setAbaAtiva('divisoes')}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
                >
                  Iniciar divisão
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {historico.map((h) => (
                  <div key={h.id} className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white">{h.nome}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{h.data} · {h.seriesConcluidas} séries concluídas</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Volume total</div>
                      <div className="text-base font-bold text-blue-400">{h.volume.toLocaleString('pt-BR')} kg</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ABA: PERFIL & METAS */}
        {abaAtiva === 'perfil' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h1 className="text-2xl font-bold text-white">Meu Perfil & Metas</h1>
              <p className="text-sm text-slate-400 mt-1">Suas metas diárias são salvas automaticamente no navegador.</p>
            </div>
            <div className="bg-[#0F141C] border border-[#1E2633] rounded-2xl p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Nome</label>
                  <input
                    type="text"
                    value={perfil.nome}
                    onChange={(e) => setPerfil({ ...perfil, nome: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090B0F] border border-[#1E2633] text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Objetivo</label>
                  <input
                    type="text"
                    value={perfil.objetivo}
                    onChange={(e) => setPerfil({ ...perfil, objetivo: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090B0F] border border-[#1E2633] text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { k: 'metaKcal', label: 'Meta kcal' },
                  { k: 'metaProt', label: 'Proteína (g)' },
                  { k: 'metaCarb', label: 'Carb (g)' },
                  { k: 'metaGord', label: 'Gordura (g)' }
                ].map((f) => (
                  <div key={f.k}>
                    <label className="block text-xs text-slate-400 mb-1.5">{f.label}</label>
                    <input
                      type="number"
                      value={perfil[f.k]}
                      onChange={(e) => setPerfil({ ...perfil, [f.k]: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-[#090B0F] border border-[#1E2633] text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400">
                <CheckCircle2 size={15} /> Alterações salvas localmente no dispositivo.
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Navegação Mobile Inferior */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0B0E14] border-t border-[#1E2633] px-2 py-2 flex justify-around z-20">
        {[
          { id: 'divisoes', label: 'Treinos', icon: Dumbbell },
          { id: 'painel', label: 'Painel', icon: Activity },
          { id: 'biblioteca', label: '100 Ex.', icon: BookOpen },
          { id: 'dieta', label: 'Dieta', icon: Utensils },
          { id: 'historico', label: 'Histórico', icon: History }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setAbaAtiva(id)}
            className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium ${
              abaAtiva === id ? 'text-blue-400' : 'text-slate-500'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
