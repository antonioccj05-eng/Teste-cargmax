const KG_TO_LB = 2.20462;
const MUSCLES = [
  'peito','costas','ombros','trapézio','bíceps','tríceps','antebraço','abdômen',
  'lombar','glúteos','quadríceps','posteriores','adutores','abdutores','panturrilhas','cardio'
];
const EQUIPS = [
  'barra','barra W','halteres','anilhas','kettlebell','Smith','polias e crossover',
  'máquinas articuladas','máquinas com placas','bancos','barras fixas e paralelas',
  'peso corporal','elásticos','TRX','esteira','bicicleta','elíptico','escada','remo'
];

const CATALOG = [
  {
    "id": "sup_reto",
    "name": "Supino reto com barra",
    "muscle": "peito",
    "equip": "barra",
    "aliases": [
      "supino reto",
      "bench press"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "sup_reto_h",
    "name": "Supino reto com halteres",
    "muscle": "peito",
    "equip": "halteres",
    "aliases": [
      "supino halteres"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "sup_inc_b",
    "name": "Supino inclinado com barra",
    "muscle": "peito",
    "equip": "barra",
    "aliases": [
      "inclinado barra"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "sup_inc_h",
    "name": "Supino inclinado com halteres",
    "muscle": "peito",
    "equip": "halteres",
    "aliases": [
      "inclinado halteres"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "sup_inc_smith",
    "name": "Supino inclinado no Smith",
    "muscle": "peito",
    "equip": "Smith",
    "aliases": [
      "smith inclinado"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "sup_dec",
    "name": "Supino declinado com barra",
    "muscle": "peito",
    "equip": "barra",
    "aliases": [
      "declinado"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "chest_press",
    "name": "Supino articulado / Chest press",
    "muscle": "peito",
    "equip": "máquinas articuladas",
    "aliases": [
      "supino maquina",
      "chest press"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "peck_deck",
    "name": "Peck deck / Voador",
    "muscle": "peito",
    "equip": "máquinas com placas",
    "aliases": [
      "voador",
      "peck deck",
      "butterfly"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "crucifixo_h",
    "name": "Crucifixo reto com halteres",
    "muscle": "peito",
    "equip": "halteres",
    "aliases": [
      "crucifixo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "crossover_alto",
    "name": "Crossover polia alta",
    "muscle": "peito",
    "equip": "polias e crossover",
    "aliases": [
      "cabo alto",
      "crossover"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "crossover_medio",
    "name": "Crossover polia média",
    "muscle": "peito",
    "equip": "polias e crossover",
    "aliases": [
      "cabo medio"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "flexao",
    "name": "Flexão de braços",
    "muscle": "peito",
    "equip": "peso corporal",
    "aliases": [
      "push up",
      "apoio"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pux_frente",
    "name": "Puxada frontal aberta",
    "muscle": "costas",
    "equip": "polias e crossover",
    "aliases": [
      "pulley frente",
      "puxador"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pux_triang",
    "name": "Puxada frontal com triângulo",
    "muscle": "costas",
    "equip": "polias e crossover",
    "aliases": [
      "pulley triangulo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pux_supin",
    "name": "Puxada frontal supinada",
    "muscle": "costas",
    "equip": "polias e crossover",
    "aliases": [
      "puxada invertida"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_baixa",
    "name": "Remada baixa na polia",
    "muscle": "costas",
    "equip": "polias e crossover",
    "aliases": [
      "pulley baixo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_curv",
    "name": "Remada curvada com barra",
    "muscle": "costas",
    "equip": "barra",
    "aliases": [
      "curvada"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_cav",
    "name": "Remada cavalinho / T-bar",
    "muscle": "costas",
    "equip": "barra",
    "aliases": [
      "cavalinho",
      "t-bar"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_art",
    "name": "Remada articulada neutra",
    "muscle": "costas",
    "equip": "máquinas articuladas",
    "aliases": [
      "hammer",
      "maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_serrote",
    "name": "Remada unilateral com halter (Serrote)",
    "muscle": "costas",
    "equip": "halteres",
    "aliases": [
      "serrote"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pulldown",
    "name": "Pulldown na polia com corda",
    "muscle": "costas",
    "equip": "polias e crossover",
    "aliases": [
      "pulldown"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "barra_fixa",
    "name": "Barra fixa pronada",
    "muscle": "costas",
    "equip": "barras fixas e paralelas",
    "aliases": [
      "pull up"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "graviton",
    "name": "Barra fixa no Graviton",
    "muscle": "costas",
    "equip": "máquinas com placas",
    "aliases": [
      "graviton"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_maq",
    "name": "Remada baixa na máquina",
    "muscle": "costas",
    "equip": "máquinas com placas",
    "aliases": [
      "remada maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "des_h",
    "name": "Desenvolvimento com halteres",
    "muscle": "ombros",
    "equip": "halteres",
    "aliases": [
      "shoulder press"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "des_b",
    "name": "Desenvolvimento com barra",
    "muscle": "ombros",
    "equip": "barra",
    "aliases": [
      "militar"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "des_maq",
    "name": "Desenvolvimento na máquina",
    "muscle": "ombros",
    "equip": "máquinas articuladas",
    "aliases": [
      "shoulder maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "des_smith",
    "name": "Desenvolvimento no Smith",
    "muscle": "ombros",
    "equip": "Smith",
    "aliases": [
      "smith ombro"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_lat",
    "name": "Elevação lateral com halteres",
    "muscle": "ombros",
    "equip": "halteres",
    "aliases": [
      "lateral"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_lat_polia",
    "name": "Elevação lateral na polia",
    "muscle": "ombros",
    "equip": "polias e crossover",
    "aliases": [
      "lateral cabo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_lat_maq",
    "name": "Elevação lateral na máquina",
    "muscle": "ombros",
    "equip": "máquinas com placas",
    "aliases": [
      "lateral maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_front",
    "name": "Elevação frontal com halteres",
    "muscle": "ombros",
    "equip": "halteres",
    "aliases": [
      "frontal"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "cruc_inv",
    "name": "Crucifixo inverso na máquina",
    "muscle": "ombros",
    "equip": "máquinas com placas",
    "aliases": [
      "voador inverso",
      "rear delt"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "face_pull",
    "name": "Face pull na polia",
    "muscle": "ombros",
    "equip": "polias e crossover",
    "aliases": [
      "posterior ombro"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "encolh_h",
    "name": "Encolhimento com halteres",
    "muscle": "trapézio",
    "equip": "halteres",
    "aliases": [
      "encolhimento"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "encolh_b",
    "name": "Encolhimento com barra",
    "muscle": "trapézio",
    "equip": "barra",
    "aliases": [
      "shrug barra"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "encolh_smith",
    "name": "Encolhimento no Smith",
    "muscle": "trapézio",
    "equip": "Smith",
    "aliases": [
      "shrug smith"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rem_alta",
    "name": "Remada alta na polia",
    "muscle": "trapézio",
    "equip": "polias e crossover",
    "aliases": [
      "remada alta"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_dir",
    "name": "Rosca direta com barra",
    "muscle": "bíceps",
    "equip": "barra",
    "aliases": [
      "rosca barra"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_w",
    "name": "Rosca direta com barra W",
    "muscle": "bíceps",
    "equip": "barra W",
    "aliases": [
      "barra w"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_alt",
    "name": "Rosca alternada com halteres",
    "muscle": "bíceps",
    "equip": "halteres",
    "aliases": [
      "alternada"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_mart",
    "name": "Rosca martelo com halteres",
    "muscle": "bíceps",
    "equip": "halteres",
    "aliases": [
      "martelo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_scott",
    "name": "Rosca Scott na máquina",
    "muscle": "bíceps",
    "equip": "máquinas com placas",
    "aliases": [
      "scott"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_inc",
    "name": "Rosca inclinada com halteres",
    "muscle": "bíceps",
    "equip": "halteres",
    "aliases": [
      "rosca 45"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_conc",
    "name": "Rosca concentrada",
    "muscle": "bíceps",
    "equip": "halteres",
    "aliases": [
      "concentrada"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_polia",
    "name": "Rosca na polia baixa",
    "muscle": "bíceps",
    "equip": "polias e crossover",
    "aliases": [
      "rosca cabo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_polia",
    "name": "Tríceps na polia com barra",
    "muscle": "tríceps",
    "equip": "polias e crossover",
    "aliases": [
      "pushdown",
      "pulley"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_corda",
    "name": "Tríceps na polia com corda",
    "muscle": "tríceps",
    "equip": "polias e crossover",
    "aliases": [
      "corda"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_fran_w",
    "name": "Tríceps francês com barra W",
    "muscle": "tríceps",
    "equip": "barra W",
    "aliases": [
      "frances"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_fran_h",
    "name": "Tríceps francês com halter",
    "muscle": "tríceps",
    "equip": "halteres",
    "aliases": [
      "frances halter"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_testa",
    "name": "Tríceps testa com barra W",
    "muscle": "tríceps",
    "equip": "barra W",
    "aliases": [
      "testa"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "tric_coice",
    "name": "Tríceps coice na polia",
    "muscle": "tríceps",
    "equip": "polias e crossover",
    "aliases": [
      "coice"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "mergulho_par",
    "name": "Mergulho nas paralelas",
    "muscle": "tríceps",
    "equip": "barras fixas e paralelas",
    "aliases": [
      "paralelas"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "mergulho_bco",
    "name": "Mergulho no banco",
    "muscle": "tríceps",
    "equip": "bancos",
    "aliases": [
      "banco triceps"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "rosca_inv",
    "name": "Rosca inversa com barra W",
    "muscle": "antebraço",
    "equip": "barra W",
    "aliases": [
      "inversa"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "flex_punho",
    "name": "Flexão de punho com barra",
    "muscle": "antebraço",
    "equip": "barra",
    "aliases": [
      "punho"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "ext_punho",
    "name": "Extensão de punho com halter",
    "muscle": "antebraço",
    "equip": "halteres",
    "aliases": [
      "extensao punho"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "agach_livre",
    "name": "Agachamento livre com barra",
    "muscle": "quadríceps",
    "equip": "barra",
    "aliases": [
      "squat"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "agach_smith",
    "name": "Agachamento no Smith",
    "muscle": "quadríceps",
    "equip": "Smith",
    "aliases": [
      "smith"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "leg_45",
    "name": "Leg press 45°",
    "muscle": "quadríceps",
    "equip": "máquinas articuladas",
    "aliases": [
      "leg press"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "leg_horiz",
    "name": "Leg press horizontal",
    "muscle": "quadríceps",
    "equip": "máquinas com placas",
    "aliases": [
      "leg horizontal"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "hack",
    "name": "Hack machine",
    "muscle": "quadríceps",
    "equip": "máquinas articuladas",
    "aliases": [
      "hack"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "extensora",
    "name": "Cadeira extensora",
    "muscle": "quadríceps",
    "equip": "máquinas com placas",
    "aliases": [
      "extensora"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "bulgaro",
    "name": "Afundo búlgaro com halteres",
    "muscle": "quadríceps",
    "equip": "halteres",
    "aliases": [
      "bulgaro"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "afundo_h",
    "name": "Afundo com halteres",
    "muscle": "quadríceps",
    "equip": "halteres",
    "aliases": [
      "avanco"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "passada",
    "name": "Passada / Avanço caminhando",
    "muscle": "quadríceps",
    "equip": "halteres",
    "aliases": [
      "passada"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "agach_sumo",
    "name": "Agachamento sumô com halter",
    "muscle": "quadríceps",
    "equip": "halteres",
    "aliases": [
      "sumo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "mesa_flex",
    "name": "Mesa flexora",
    "muscle": "posteriores",
    "equip": "máquinas com placas",
    "aliases": [
      "mesa"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "cad_flex",
    "name": "Cadeira flexora",
    "muscle": "posteriores",
    "equip": "máquinas com placas",
    "aliases": [
      "cadeira flexora"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "flex_pe",
    "name": "Flexora em pé unilateral",
    "muscle": "posteriores",
    "equip": "máquinas com placas",
    "aliases": [
      "flexora em pe"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "nordica",
    "name": "Flexão nórdica (assistida)",
    "muscle": "posteriores",
    "equip": "peso corporal",
    "aliases": [
      "nordica"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "flex_bola",
    "name": "Flexão de joelhos na bola",
    "muscle": "posteriores",
    "equip": "peso corporal",
    "aliases": [
      "bola"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "good_morning",
    "name": "Bom dia (Good morning) leve",
    "muscle": "posteriores",
    "equip": "barra",
    "aliases": [
      "bom dia"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "terra_conv",
    "name": "Levantamento terra convencional",
    "muscle": "posteriores",
    "equip": "barra",
    "aliases": [
      "terra",
      "deadlift",
      "levantamento terra"
    ],
    "optional": true,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "terra_romeno",
    "name": "Levantamento terra romeno / Stiff",
    "muscle": "posteriores",
    "equip": "barra",
    "aliases": [
      "stiff",
      "rdl",
      "terra romeno",
      "deadlift"
    ],
    "optional": true,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_pelv",
    "name": "Elevação pélvica com barra",
    "muscle": "glúteos",
    "equip": "barra",
    "aliases": [
      "hip thrust",
      "ponte"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_pelv_maq",
    "name": "Elevação pélvica na máquina",
    "muscle": "glúteos",
    "equip": "máquinas articuladas",
    "aliases": [
      "hip thrust maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "elev_pelv_h",
    "name": "Elevação pélvica com halter",
    "muscle": "glúteos",
    "equip": "halteres",
    "aliases": [
      "ponte halter"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "gluteo_polia",
    "name": "Glúteo na polia / Coice no cabo",
    "muscle": "glúteos",
    "equip": "polias e crossover",
    "aliases": [
      "kickback"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "gluteo_maq",
    "name": "Glúteo na máquina (Coice)",
    "muscle": "glúteos",
    "equip": "máquinas com placas",
    "aliases": [
      "coice maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "step_up",
    "name": "Subida no banco (Step-up)",
    "muscle": "glúteos",
    "equip": "bancos",
    "aliases": [
      "step up"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "adutora",
    "name": "Cadeira adutora",
    "muscle": "adutores",
    "equip": "máquinas com placas",
    "aliases": [
      "adutora"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abdu_cad",
    "name": "Cadeira abdutora",
    "muscle": "abdutores",
    "equip": "máquinas com placas",
    "aliases": [
      "abdutora"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abdu_polia",
    "name": "Abdução de quadril na polia",
    "muscle": "abdutores",
    "equip": "polias e crossover",
    "aliases": [
      "abducao cabo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abdu_elast",
    "name": "Abdução com elástico / Mini band",
    "muscle": "abdutores",
    "equip": "elásticos",
    "aliases": [
      "mini band"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pant_pe",
    "name": "Panturrilha em pé na máquina",
    "muscle": "panturrilhas",
    "equip": "máquinas com placas",
    "aliases": [
      "panturrilha em pe"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pant_sent",
    "name": "Panturrilha sentado na máquina",
    "muscle": "panturrilhas",
    "equip": "máquinas com placas",
    "aliases": [
      "soleo"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pant_leg",
    "name": "Panturrilha no Leg Press 45°",
    "muscle": "panturrilhas",
    "equip": "máquinas articuladas",
    "aliases": [
      "panturrilha leg"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "pant_smith",
    "name": "Panturrilha no Smith",
    "muscle": "panturrilhas",
    "equip": "Smith",
    "aliases": [
      "panturrilha smith"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "prancha",
    "name": "Prancha abdominal",
    "muscle": "abdômen",
    "equip": "peso corporal",
    "aliases": [
      "plank"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "prancha_lat",
    "name": "Prancha lateral",
    "muscle": "abdômen",
    "equip": "peso corporal",
    "aliases": [
      "lateral plank"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abd_polia",
    "name": "Abdominal na polia alta",
    "muscle": "abdômen",
    "equip": "polias e crossover",
    "aliases": [
      "cable crunch"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abd_maq",
    "name": "Abdominal na máquina",
    "muscle": "abdômen",
    "equip": "máquinas com placas",
    "aliases": [
      "crunch maquina"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abd_infra",
    "name": "Abdominal infra na paralela",
    "muscle": "abdômen",
    "equip": "barras fixas e paralelas",
    "aliases": [
      "elevacao pernas"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abd_solo",
    "name": "Abdominal supra no solo",
    "muscle": "abdômen",
    "equip": "peso corporal",
    "aliases": [
      "crunch"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "abd_roda",
    "name": "Roda abdominal",
    "muscle": "abdômen",
    "equip": "peso corporal",
    "aliases": [
      "ab wheel"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "hiperext",
    "name": "Hiperextensão lombar no banco romano",
    "muscle": "lombar",
    "equip": "bancos",
    "aliases": [
      "lombar",
      "banco romano"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "esteira_caminhada",
    "name": "Esteira caminhada inclinada",
    "muscle": "cardio",
    "equip": "esteira",
    "aliases": [
      "caminhada"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "esteira_corrida",
    "name": "Esteira corrida contínua",
    "muscle": "cardio",
    "equip": "esteira",
    "aliases": [
      "corrida"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "bike",
    "name": "Bicicleta ergométrica",
    "muscle": "cardio",
    "equip": "bicicleta",
    "aliases": [
      "bike"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "eliptico",
    "name": "Elíptico / Transport",
    "muscle": "cardio",
    "equip": "elíptico",
    "aliases": [
      "transport"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  },
  {
    "id": "escada",
    "name": "Simulador de escada",
    "muscle": "cardio",
    "equip": "escada",
    "aliases": [
      "escada",
      "stairmaster"
    ],
    "optional": false,
    "fav": false,
    "custom": false,
    "notes": ""
  }
];
const TACO_FOODS = [
      { id:'frango', name:'Peito de frango grelhado (100g)', kcal:159, p:32, c:0, g:2.5 },
      { id:'arroz', name:'Arroz branco cozido (100g)', kcal:128, p:2.5, c:28, g:0.2 },
      { id:'feijao', name:'Feijão carioca cozido (100g)', kcal:76, p:4.8, c:13.6, g:0.5 },
      { id:'ovo', name:'Ovo de galinha cozido (100g)', kcal:146, p:13.3, c:0.6, g:9.5 },
      { id:'albumina', name:'Albumina em pó (30g)', kcal:108, p:22, c:1.5, g:0.2 },
      { id:'aveia', name:'Aveia em flocos (100g)', kcal:394, p:13.9, c:66.6, g:8.5 },
      { id:'banana', name:'Banana prata (100g)', kcal:98, p:1.3, c:26, g:0.1 },
      { id:'patinho', name:'Patinho moído cozido (100g)', kcal:219, p:35.9, c:0, g:7.3 }
    ];

const PRESETS = [
  {
    id:'fb3', name:'Full Body 3x (A/B/C)',
    days: {
      A: ['agach_smith','sup_reto','pux_frente','mesa_flex','elev_lat','rosca_dir','prancha'],
      B: ['elev_pelv','leg_45','sup_inc_h','rem_baixa','des_h','tric_polia','pant_pe'],
      C: ['hack','elev_pelv','chest_press','rem_art','cad_flex','elev_lat','abd_polia']
    }
  },
  {
    id:'ul4', name:'Upper / Lower 4x',
    days: {
      UpperA: ['sup_reto','rem_curv','des_h','pux_frente','elev_lat','rosca_dir','tric_polia'],
      LowerA: ['agach_livre','elev_pelv','leg_45','mesa_flex','pant_pe','abd_polia'],
      UpperB: ['sup_inc_h','pux_frente','chest_press','rem_baixa','cruc_inv','rosca_mart','tric_fran_w'],
      LowerB: ['hack','elev_pelv','bulgaro','extensora','cad_flex','pant_sent']
    }
  },
  {
    id:'ppl3', name:'Push / Pull / Legs 3x',
    days: {
      Push: ['sup_reto','sup_inc_h','chest_press','elev_lat','tric_polia','tric_fran_w'],
      Pull: ['pux_frente','rem_curv','rem_baixa','cruc_inv','rosca_dir','rosca_mart'],
      Legs: ['agach_livre','elev_pelv','leg_45','mesa_flex','pant_pe','abd_polia']
    }
  }
];

function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function prevDayKey(key) {
  const [y,m,d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d - 1);
  return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}
function toDisplayLoad(kg) {
  const val = state.unit === 'lb' ? kg * KG_TO_LB : kg;
  return Math.round(val * 10) / 10;
}
function toCanonicalKg(val) {
  const n = Number(val) || 0;
  return state.unit === 'lb' ? Math.round((n / KG_TO_LB) * 100) / 100 : n;
}

const STORE_KEY = 'cargamax_v5_state';
const defaultState = () => ({
  theme: 'dark',
  unit: 'kg',
  goals: { kcal: 2400, p: 150, c: 260, g: 70 },
  exercises: CATALOG.map(e => ({ ...e, aliases: [...(e.aliases || [])] })),
  customWorkouts: [],
  history: [],
  weights: [{ date: Date.now(), kg: 86.0 }],
  dietByDate: {},
  waterByDate: {},
  activeSession: null,
  recentIds: ['sup_reto', 'elev_pelv', 'peck_deck']
});

let state = loadState();
let activeDietDate = todayKey();
let activeSession = state.activeSession;
let pickerTargetIdx = null;
let pickerTab = 'all';
let addExFromPicker = false;
let timerEndAt = 0, timerPaused = false, timerRemainMs = 0, timerInterval = null, sessionInterval = null;
let saveTimer = null;

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!raw || !Array.isArray(raw.exercises)) return defaultState();
    return { ...defaultState(), ...raw };
  } catch (err) { return defaultState(); }
}
function saveState(immediate = false) {
  const write = () => {
    try {
      state.activeSession = activeSession;
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {}
  };
  if (immediate) { clearTimeout(saveTimer); write(); return; }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(write, 120);
}
function haptic(ms = 10) { try { navigator.vibrate && navigator.vibrate(ms); } catch (err) {} }
function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
}
function initSelects() {
  const mOpts = MUSCLES.map(m => `<option value="${m}">${m}</option>`).join('');
  const eOpts = EQUIPS.map(e => `<option value="${e}">${e}</option>`).join('');
  document.getElementById('pickerMuscle').innerHTML = `<option value="">Todos músculos</option>` + mOpts;
  document.getElementById('pickerEquip').innerHTML = `<option value="">Todos aparelhos</option>` + eOpts;
  document.getElementById('exMuscle').innerHTML = mOpts;
  document.getElementById('exEquip').innerHTML = eOpts;
  document.getElementById('foodSelect').innerHTML = TACO_FOODS.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('');
  document.getElementById('dietDateInput').value = activeDietDate;
}
function switchTab(name, btn) {
  haptic(8);
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name)?.classList.add('active');
  document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active'));
  const targetBtn = btn || document.querySelector(`.nav button[data-tab="${name}"]`);
  if (targetBtn) targetBtn.classList.add('active');
  renderAll();
}
function getLastPerformance(exId) {
  for (let i = state.history.length - 1; i >= 0; i--) {
    const ex = state.history[i].items?.find(x => x.exId === exId);
    if (ex && ex.sets?.length) {
      const valid = ex.sets.filter(s => s.done && s.type !== 'aquecimento');
      const arr = valid.length ? valid : ex.sets;
      const last = arr[arr.length - 1];
      return { text: `${toDisplayLoad(last.load)} ${state.unit} × ${arr.map(s => s.reps).join(', ')}`, loadKg: last.load, reps: last.reps };
    }
  }
  return null;
}
function startWorkout(items = null, title = 'Treino livre') {
  haptic(16);
  activeSession = {
    title, startedAt: Date.now(),
    items: (items || []).map(exId => {
      const ex = state.exercises.find(e => e.id === exId) || { id: exId, name: exId };
      const last = getLastPerformance(ex.id);
      return {
        exId: ex.id, name: ex.name, group: '', rest: 90,
        sets: [{ load: last ? last.loadKg : 20, reps: last ? last.reps : 10, type: 'normal', done: false, ghost: !!last }]
      };
    })
  };
  saveState(true); openWorkoutOverlay();
}
function startSingleById(exId) {
  const ex = state.exercises.find(e => e.id === exId);
  if (ex) startWorkout([ex.id], ex.name);
}
function openWorkoutOverlay() {
  if (!activeSession) return;
  document.getElementById('workoutOverlay').classList.add('open');
  clearInterval(sessionInterval);
  sessionInterval = setInterval(() => {
    if (!activeSession) return;
    const s = Math.floor((Date.now() - activeSession.startedAt) / 1000);
    document.getElementById('activeElapsed').textContent = `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  }, 1000);
  renderActiveWorkout();
}
function minimizeWorkout() { haptic(8); document.getElementById('workoutOverlay').classList.remove('open'); renderAll(); }
function renderActiveWorkout() {
  if (!activeSession) return;
  document.getElementById('activeTitle').textContent = activeSession.title;
  const box = document.getElementById('activeExercises');
  if (!activeSession.items.length) {
    box.innerHTML = `<div class="card"><span class="h3">Sessão vazia iniciada</span><p class="muted">Toque em <strong>+ Exercício</strong> para escolher o que treinar agora.</p></div>`;
    return;
  }
  box.innerHTML = activeSession.items.map((item, ei) => {
    const last = getLastPerformance(item.exId);
    return `
      <div class="card">
        <div class="between">
          <div>
            <div class="row"><span class="h3">${esc(item.name)}</span>${item.group ? `<span class="badge badge-accent">${esc(item.group)}</span>` : ''}</div>
            <div class="muted">${last ? 'Última vez: ' + last.text : 'Sem histórico anterior'}</div>
          </div>
          <div class="row">
            <button class="btn-sm" data-action="open-picker" data-target="${ei}">Trocar</button>
            <button class="btn-danger btn-sm" data-action="remove-active-ex" data-ei="${ei}">✕</button>
          </div>
        </div>
        ${item.sets.map((s, si) => `
          <div class="set-row ${s.done ? 'done' : ''}">
            <button class="set-num" data-action="cycle-set-type" data-ei="${ei}" data-si="${si}">${s.type==='aquecimento'?'AQ':s.type==='drop'?'DP':s.type==='falha'?'FL':(si+1)}</button>
            <input type="number" step="0.5" value="${toDisplayLoad(s.load)}" class="${s.ghost&&!s.done?'ghost-hint':''}" data-set-field="load" data-ei="${ei}" data-si="${si}" />
            <input type="number" value="${s.reps}" class="${s.ghost&&!s.done?'ghost-hint':''}" data-set-field="reps" data-ei="${ei}" data-si="${si}" />
            <button class="btn-sm ${s.done ? 'btn-primary' : ''}" data-action="toggle-set-done" data-ei="${ei}" data-si="${si}">${s.done ? '✓' : 'OK'}</button>
          </div>
        `).join('')}
        <div class="between">
          <button class="btn-sm" data-action="add-set" data-ei="${ei}">+ Série</button>
          <select class="item-rest-select" data-ei="${ei}" style="width:auto;min-height:40px">
            ${[60,90,120,180].map(r => `<option value="${r}" ${item.rest===r?'selected':''}>Descanso ${r}s</option>`).join('')}
          </select>
        </div>
      </div>`;
  }).join('');
}
function cycleSetType(ei, si) {
  haptic(8);
  const types = ['normal', 'aquecimento', 'drop', 'falha'];
  const s = activeSession.items[ei].sets[si];
  s.type = types[(types.indexOf(s.type) + 1) % types.length];
  saveState(); renderActiveWorkout();
}
function updateSet(ei, si, field, val) {
  const s = activeSession.items[ei].sets[si];
  s[field] = field === 'load' ? toCanonicalKg(val) : Math.max(0, Number(val) || 0);
  s.ghost = false;
  saveState();
}
function addSet(ei) {
  const prev = activeSession.items[ei].sets[activeSession.items[ei].sets.length - 1] || { load: 20, reps: 10, type: 'normal' };
  activeSession.items[ei].sets.push({ load: prev.load, reps: prev.reps, type: 'normal', done: false, ghost: false });
  saveState(); renderActiveWorkout();
}
function removeActiveEx(ei) { activeSession.items.splice(ei, 1); saveState(); renderActiveWorkout(); }
function toggleSetDone(ei, si) {
  haptic(16);
  const s = activeSession.items[ei].sets[si];
  s.done = !s.done; s.ghost = false;
  saveState(); renderActiveWorkout();
  if (s.done) startTimer(activeSession.items[ei].rest || 90);
}
function openSupersetModal() {
  if (!activeSession || activeSession.items.length < 2) return toast('Adicione ao menos 2 exercícios.');
  const opts = activeSession.items.map((it, i) => `<option value="${i}">${i+1}. ${esc(it.name)}</option>`).join('');
  openActionModal(`<span class="h3">Criar Bi-set / Superset</span><select id="ssA">${opts}</select><select id="ssB">${opts}</select><button class="btn-primary btn-block" data-action="apply-superset">Agrupar como Superset</button><button class="btn-block" data-action="close-action-modal">Cancelar</button>`);
}
function applySuperset() {
  const a = +document.getElementById('ssA').value, b = +document.getElementById('ssB').value;
  if (a === b) return toast('Escolha dois exercícios diferentes.');
  const tag = 'SS-' + (activeSession.items.filter(x => x.group).length + 1);
  activeSession.items[a].group = tag; activeSession.items[b].group = tag;
  saveState(); closeActionModal(); renderActiveWorkout(); toast('Superset criado!');
}
function finishWorkout() {
  if (!activeSession) return;
  haptic(24);
  const finished = { ...activeSession, finishedAt: Date.now() };
  state.history.push(finished);
  const hadEx = activeSession.items.length > 0;
  activeSession = null; saveState(true); clearInterval(sessionInterval);
  document.getElementById('workoutOverlay').classList.remove('open'); renderAll();
  openActionModal(`
    <span class="h2">Treino salvo no histórico!</span>
    <p class="muted">Séries de aquecimento não entram nos recordes.</p>
    ${hadEx ? `<input id="customWorkoutName" placeholder="Nome para salvar como treino próprio" value="${esc(finished.title === 'Treino livre' ? 'Meu treino' : finished.title)}" /><button class="btn-primary btn-block" data-action="save-finished-custom">Guardar como treino próprio</button>` : ''}
    <button class="btn-block" data-action="close-action-modal">Concluir</button>
  `);
}
function saveFinishedAsCustom() {
  const name = (document.getElementById('customWorkoutName')?.value || 'Meu treino').trim();
  const last = state.history[state.history.length - 1];
  if (!last) return;
  state.customWorkouts.push({ id: 'cw_' + Date.now(), name, items: last.items.map(i => i.exId) });
  saveState(true); closeActionModal(); renderAll(); toast('Salvo em Meus treinos!');
}

// Cronômetro por endTime
function startTimer(sec) {
  timerPaused = false; timerEndAt = Date.now() + sec * 1000;
  document.getElementById('timerBar').classList.add('open');
  document.getElementById('timerPauseBtn').textContent = 'Pausar';
  clearInterval(timerInterval); tickTimer();
  timerInterval = setInterval(tickTimer, 250);
}
function tickTimer() {
  if (timerPaused) return;
  const ms = Math.max(0, timerEndAt - Date.now());
  const sec = Math.ceil(ms / 1000);
  document.getElementById('timerDisplay').textContent = `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
  if (ms <= 0) { stopTimer(); playBeep(); haptic(40); toast('Descanso concluído!'); }
}
function adjustTimer(d) {
  if (timerPaused) timerRemainMs = Math.max(0, timerRemainMs + d * 1000);
  else timerEndAt = Math.max(Date.now(), timerEndAt + d * 1000);
  const sec = Math.ceil((timerPaused ? timerRemainMs : Math.max(0, timerEndAt - Date.now())) / 1000);
  document.getElementById('timerDisplay').textContent = `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
}
function toggleTimerPause() {
  if (!timerPaused) { timerPaused = true; timerRemainMs = Math.max(0, timerEndAt - Date.now()); document.getElementById('timerPauseBtn').textContent = 'Retomar'; }
  else { timerPaused = false; timerEndAt = Date.now() + timerRemainMs; document.getElementById('timerPauseBtn').textContent = 'Pausar'; }
}
function stopTimer() { clearInterval(timerInterval); document.getElementById('timerBar').classList.remove('open'); }
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.frequency.value = 880; gain.gain.value = 0.06;
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.16);
  } catch (err) {}
}

function openPicker(targetIdx) {
  pickerTargetIdx = targetIdx === '' || targetIdx === null || targetIdx === undefined ? null : Number(targetIdx);
  document.getElementById('pickerModal').classList.add('open');
  renderPicker();
}
function closePicker() { document.getElementById('pickerModal').classList.remove('open'); }
function matchExercise(e, q) {
  if (!q) return true;
  return [e.name, e.muscle, e.equip, ...(e.aliases || [])].join(' ').toLowerCase().includes(q.toLowerCase());
}
function renderPicker() {
  const q = (document.getElementById('pickerQuery')?.value || '').trim();
  const m = document.getElementById('pickerMuscle')?.value || '';
  const eq = document.getElementById('pickerEquip')?.value || '';
  let list = state.exercises.filter(e => matchExercise(e, q) && (!m || e.muscle === m) && (!eq || e.equip === eq));
  if (pickerTab === 'optional') list = list.filter(e => e.optional);
  if (pickerTab === 'recent') list = list.filter(e => state.recentIds.includes(e.id));
  if (pickerTab === 'fav') list = list.filter(e => e.fav);
  document.getElementById('pickerList').innerHTML = list.map(e => {
    const last = getLastPerformance(e.id);
    return `<div class="card-2 between"><div><div class="row"><strong>${esc(e.name)}</strong>${e.optional ? '<span class="badge badge-warn">Opcional</span>' : ''}</div><div class="muted">${esc(e.muscle)} · ${esc(e.equip)}${last ? ' · ' + last.text : ''}</div></div><div class="row"><button class="btn-sm" data-action="toggle-fav" data-id="${esc(e.id)}">${e.fav ? '★' : '☆'}</button><button class="btn-primary btn-sm" data-action="pick-exercise" data-id="${esc(e.id)}">Usar</button></div></div>`;
  }).join('') || '<p class="muted">Nenhum exercício encontrado.</p>';
}
function toggleFav(id) { const e = state.exercises.find(x => x.id === id); if (e) { e.fav = !e.fav; saveState(); renderPicker(); renderLibrary(); } }
function pickExercise(id) {
  const ex = state.exercises.find(x => x.id === id);
  if (!ex || !activeSession) return;
  state.recentIds = [id, ...state.recentIds.filter(x => x !== id)].slice(0, 20);
  const last = getLastPerformance(id);
  const entry = { exId: ex.id, name: ex.name, group: '', rest: 90, sets: [{ load: last ? last.loadKg : 20, reps: last ? last.reps : 10, type: 'normal', done: false, ghost: !!last }] };
  if (pickerTargetIdx !== null) activeSession.items[pickerTargetIdx] = entry;
  else activeSession.items.push(entry);
  saveState(); closePicker(); renderActiveWorkout();
}
function openNewExerciseModal(fromPicker) { addExFromPicker = Boolean(fromPicker); document.getElementById('newExModal').classList.add('open'); }
function closeNewExModal() { document.getElementById('newExModal').classList.remove('open'); }
function saveNewExercise() {
  const name = (document.getElementById('exName').value || '').trim();
  if (!name) return toast('Informe o nome.');
  const item = {
    id: 'custom_' + Date.now(), name,
    muscle: document.getElementById('exMuscle').value,
    equip: document.getElementById('exEquip').value,
    aliases: (document.getElementById('exAliases').value || '').split(',').map(s => s.trim()).filter(Boolean),
    notes: (document.getElementById('exNotes').value || '').trim(),
    optional: false, fav: true, custom: true
  };
  state.exercises.unshift(item); saveState(true); closeNewExModal();
  if (addExFromPicker && activeSession) pickExercise(item.id); else renderLibrary();
  toast('Exercício cadastrado!');
}
function openCreateCustomWorkout() { openActionModal(`<span class="h3">Novo treino próprio</span><input id="cwName" placeholder="Ex.: Upper Força" /><button class="btn-primary btn-block" data-action="create-custom-workout">Criar</button><button class="btn-block" data-action="close-action-modal">Cancelar</button>`); }
function createCustomWorkout() {
  const name = (document.getElementById('cwName')?.value || '').trim();
  if (!name) return toast('Digite um nome.');
  state.customWorkouts.push({ id: 'cw_' + Date.now(), name, items: ['sup_reto', 'elev_pelv'] });
  saveState(true); closeActionModal(); renderAll(); toast('Treino criado!');
}
function startPreset(pid, dayKey) {
  const p = PRESETS.find(x => x.id === pid);
  if (p && p.days[dayKey]) startWorkout(p.days[dayKey], `${p.name} - ${dayKey}`);
}
function startCustom(idx) {
  const cw = state.customWorkouts[Number(idx)];
  if (cw) startWorkout(cw.items, cw.name);
}

// Dieta por data + metas editáveis
function getDietLogs(dateKey) { return state.dietByDate[dateKey] || (state.dietByDate[dateKey] = []); }
function getWater(dateKey) { return state.waterByDate[dateKey] || 0; }
function saveDietGoals() {
  state.goals = {
    kcal: Math.max(500, +document.getElementById('goalKcal').value || 2400),
    p: Math.max(0, +document.getElementById('goalP').value || 150),
    c: Math.max(0, +document.getElementById('goalC').value || 260),
    g: Math.max(0, +document.getElementById('goalG').value || 70)
  };
  saveState(true); renderAll(); toast('Metas atualizadas!');
}
function addFoodLog() {
  const f = TACO_FOODS.find(x => x.id === document.getElementById('foodSelect').value) || TACO_FOODS[0];
  const g = Math.max(1, +document.getElementById('foodGrams').value || 100);
  const base = f.id === 'albumina' ? g / 30 : g / 100;
  getDietLogs(activeDietDate).push({ name: `${f.name.replace(/\(.*\)/,'').trim()} (${g}g)`, kcal: Math.round(f.kcal*base), p: +(f.p*base).toFixed(1), c: +(f.c*base).toFixed(1), g: +(f.g*base).toFixed(1) });
  saveState(); renderAll(); toast('Alimento adicionado!');
}
function removeFoodLog(i) { getDietLogs(activeDietDate).splice(Number(i), 1); saveState(); renderAll(); }
function copyYesterdayDiet() {
  const prev = state.dietByDate[prevDayKey(activeDietDate)] || [];
  if (!prev.length) return toast('Sem registros no dia anterior.');
  const cur = getDietLogs(activeDietDate);
  prev.forEach(item => cur.push({ ...item }));
  saveState(); renderAll(); toast('Refeições do dia anterior copiadas!');
}
function addWater(ml) { haptic(8); state.waterByDate[activeDietDate] = getWater(activeDietDate) + Number(ml); saveState(); renderAll(); }

function logWeight() {
  const val = +document.getElementById('weightInput').value;
  if (!val) return toast('Informe o peso.');
  state.weights.push({ date: Date.now(), kg: toCanonicalKg(val) }); saveState(true); renderAll(); toast('Peso salvo!');
}
function calc1RM() {
  const w = +document.getElementById('rmWeight').value, r = +document.getElementById('rmReps').value;
  if (!w || !r) return toast('Preencha carga e reps.');
  document.getElementById('rmResult').textContent = `1RM estimado (Epley): ${(w * (1 + r / 30)).toFixed(1)} ${state.unit}`;
}
function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', state.theme); saveState(true); renderAll(); }
function toggleUnit() { state.unit = state.unit === 'kg' ? 'lb' : 'kg'; saveState(true); renderAll(); if (activeSession) renderActiveWorkout(); }
function exportCSV() {
  const rows = ['data,treino,exercicio,carga_kg,reps,tipo,concluida'];
  state.history.forEach(h => (h.items||[]).forEach(i => (i.sets||[]).forEach(s => rows.push(`${new Date(h.finishedAt).toISOString()},"${String(h.title).replace(/"/g,'""')}","${String(i.name).replace(/"/g,'""')}",${s.load},${s.reps},${s.type},${s.done}`))));
  const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cargamax_historico.csv'; a.click();
  toast('CSV exportado!');
}
function openDeleteConfirmModal() {
  openActionModal(`<span class="h3">Excluir todos os dados?</span><p class="muted">Apaga permanentemente histórico, treinos próprios, dieta e preferências deste dispositivo.</p><button class="btn-danger btn-block" data-action="confirm-delete-all">Confirmar exclusão</button><button class="btn-block" data-action="close-action-modal">Cancelar</button>`);
}
function confirmDeleteAllData() { try { localStorage.removeItem(STORE_KEY); } catch (err) {} state = defaultState(); activeSession = null; closeActionModal(); renderAll(); toast('Dados apagados.'); }
function openActionModal(html) { document.getElementById('actionModalBody').innerHTML = html; document.getElementById('actionModal').classList.add('open'); }
function closeActionModal() { document.getElementById('actionModal').classList.remove('open'); }
function renderLibrary() {
  const q = (document.getElementById('libSearch')?.value || '').trim();
  const list = state.exercises.filter(e => matchExercise(e, q));
  document.getElementById('libCount').textContent = state.exercises.length;
  document.getElementById('libList').innerHTML = list.map(e =>
    `<div class="card-2 between"><div><div class="row"><strong>${esc(e.name)}</strong>${e.optional ? '<span class="badge badge-warn">Opcional</span>' : ''}</div><div class="muted">${esc(e.muscle)} · ${esc(e.equip)}</div></div><button class="btn-sm" data-action="start-single" data-id="${esc(e.id)}">Treinar</button></div>`
  ).join('');
}
function renderAll() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('themeLabel').textContent = state.theme === 'dark' ? 'Escuro' : 'Claro';
  document.getElementById('unitLabel').textContent = state.unit;
  document.getElementById('resumeHeaderBtn').style.display = activeSession ? 'inline-flex' : 'none';
  document.getElementById('goalKcal').value = state.goals.kcal;
  document.getElementById('goalP').value = state.goals.p;
  document.getElementById('goalC').value = state.goals.c;
  document.getElementById('goalG').value = state.goals.g;

  const tLogs = getDietLogs(todayKey());
  const tKcal = Math.round(tLogs.reduce((a,b) => a + b.kcal, 0));
  const tP = tLogs.reduce((a,b) => a + b.p, 0).toFixed(0);
  const tC = tLogs.reduce((a,b) => a + b.c, 0).toFixed(0);
  const tG = tLogs.reduce((a,b) => a + b.g, 0).toFixed(0);
  const pct = Math.min(100, Math.round((tKcal / (state.goals.kcal || 2400)) * 100));
  document.getElementById('homeKcal').textContent = `${tKcal} kcal`;
  document.getElementById('homeKcalBar').style.width = `${pct}%`;
  document.getElementById('homeMacros').textContent = `P ${tP}g · C ${tC}g · G ${tG}g`;
  document.getElementById('homeWater').textContent = `Água: ${getWater(todayKey())} ml`;

  const dLogs = getDietLogs(activeDietDate);
  const dKcal = Math.round(dLogs.reduce((a,b) => a + b.kcal, 0));
  const dP = dLogs.reduce((a,b) => a + b.p, 0).toFixed(0);
  const dC = dLogs.reduce((a,b) => a + b.c, 0).toFixed(0);
  const dG = dLogs.reduce((a,b) => a + b.g, 0).toFixed(0);
  document.getElementById('dietSummary').textContent = `Consumido: ${dKcal} / ${state.goals.kcal} kcal · P ${dP}/${state.goals.p}g · C ${dC}/${state.goals.c}g · G ${dG}/${state.goals.g}g · Água: ${getWater(activeDietDate)} ml`;
  document.getElementById('foodLogList').innerHTML = dLogs.map((x, i) =>
    `<div class="card-2 between"><span class="muted">${esc(x.name)} — ${x.kcal} kcal</span><button class="btn-danger btn-sm" data-action="remove-food" data-idx="${i}">✕</button></div>`
  ).join('') || '<p class="muted">Nenhum alimento registrado nesta data.</p>';

  const last7 = state.weights.slice(-7);
  const avgKg = last7.length ? (last7.reduce((a,b) => a + b.kg, 0) / last7.length) : null;
  document.getElementById('homeWeight').textContent = avgKg ? `${toDisplayLoad(avgKg)} ${state.unit}` : '--';
  document.getElementById('weightAvgText').textContent = avgKg ? `Média 7 dias: ${toDisplayLoad(avgKg)} ${state.unit} (${last7.length} registros)` : 'Sem registros.';

  const lastH = state.history[state.history.length - 1];
  document.getElementById('homeLastDate').textContent = lastH ? new Date(lastH.finishedAt).toLocaleDateString('pt-BR') : 'Nenhuma';
  document.getElementById('homeLastSummary').textContent = lastH ? `${lastH.title} · ${(lastH.items||[]).length} exercícios` : 'Toque em INICIAR TREINO para registrar sua primeira série.';
  document.getElementById('streakBadge').textContent = `${state.history.length} treinos`;
  document.getElementById('presetList').innerHTML = PRESETS.map(p =>
    `<div class="card-2"><strong>${esc(p.name)}</strong><div class="row" style="margin-top:8px">${Object.keys(p.days).map(d => `<button class="btn-sm" data-action="start-preset" data-pid="${esc(p.id)}" data-day="${esc(d)}">${esc(d)}</button>`).join('')}</div></div>`
  ).join('');
  document.getElementById('customList').innerHTML = state.customWorkouts.map((cw, i) =>
    `<div class="card-2 between"><strong>${esc(cw.name)}</strong><div class="row"><button class="btn-primary btn-sm" data-action="start-custom" data-idx="${i}">Iniciar</button><button class="btn-danger btn-sm" data-action="delete-custom" data-idx="${i}">Excluir</button></div></div>`
  ).join('') || '<p class="muted">Nenhum treino próprio salvo ainda.</p>';
  const prs = {};
  state.history.forEach(h => (h.items||[]).forEach(i => (i.sets||[]).forEach(s => {
    if (s.done && s.type !== 'aquecimento') prs[i.name] = Math.max(prs[i.name] || 0, s.load || 0);
  })));
  document.getElementById('prList').innerHTML = Object.entries(prs).map(([k,v]) =>
    `<div class="card-2 between"><strong>${esc(k)}</strong><span class="badge badge-accent">${toDisplayLoad(v)} ${state.unit}</span></div>`
  ).join('') || '<p class="muted">Conclua séries válidas para gerar recordes.</p>';
  renderLibrary();
}

// Delegação única de eventos para máxima fluidez e zero falha de clique
function bindEvents() {
  document.addEventListener('click', (e) => {
    const backdrop = e.target.closest('.modal-backdrop');
    if (backdrop && e.target === backdrop) {
      if (backdrop.dataset.backdrop === 'picker') closePicker();
      if (backdrop.dataset.backdrop === 'newEx') closeNewExModal();
      if (backdrop.dataset.backdrop === 'action') closeActionModal();
      return;
    }
    const navBtn = e.target.closest('.nav button[data-tab]');
    if (navBtn) { switchTab(navBtn.dataset.tab, navBtn); return; }

    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    if (act === 'start-free-workout') startWorkout(null, 'Treino livre');
    else if (act === 'open-workout-overlay') openWorkoutOverlay();
    else if (act === 'open-preset-modal') switchTab('workouts');
    else if (act === 'open-custom-modal') switchTab('workouts');
    else if (act === 'open-create-custom') openCreateCustomWorkout();
    else if (act === 'create-custom-workout') createCustomWorkout();
    else if (act === 'close-action-modal') closeActionModal();
    else if (act === 'open-new-ex') openNewExerciseModal(btn.dataset.fromPicker === '1');
    else if (act === 'close-new-ex') closeNewExModal();
    else if (act === 'save-new-ex') saveNewExercise();
    else if (act === 'open-picker') openPicker(btn.dataset.target);
    else if (act === 'close-picker') closePicker();
    else if (act === 'picker-tab') { pickerTab = btn.dataset.tab; renderPicker(); }
    else if (act === 'toggle-fav') toggleFav(btn.dataset.id);
    else if (act === 'pick-exercise') pickExercise(btn.dataset.id);
    else if (act === 'start-single') startSingleById(btn.dataset.id);
    else if (act === 'start-preset') startPreset(btn.dataset.pid, btn.dataset.day);
    else if (act === 'start-custom') startCustom(btn.dataset.idx);
    else if (act === 'delete-custom') { state.customWorkouts.splice(Number(btn.dataset.idx), 1); saveState(true); renderAll(); }
    else if (act === 'minimize-workout') minimizeWorkout();
    else if (act === 'finish-workout') finishWorkout();
    else if (act === 'save-finished-custom') saveFinishedAsCustom();
    else if (act === 'open-superset') openSupersetModal();
    else if (act === 'apply-superset') applySuperset();
    else if (act === 'remove-active-ex') removeActiveEx(Number(btn.dataset.ei));
    else if (act === 'cycle-set-type') cycleSetType(Number(btn.dataset.ei), Number(btn.dataset.si));
    else if (act === 'toggle-set-done') toggleSetDone(Number(btn.dataset.ei), Number(btn.dataset.si));
    else if (act === 'add-set') addSet(Number(btn.dataset.ei));
    else if (act === 'adjust-timer') adjustTimer(Number(btn.dataset.delta));
    else if (act === 'toggle-timer-pause') toggleTimerPause();
    else if (act === 'stop-timer') stopTimer();
    else if (act === 'add-water') addWater(Number(btn.dataset.ml));
    else if (act === 'copy-yesterday-diet') copyYesterdayDiet();
    else if (act === 'save-diet-goals') saveDietGoals();
    else if (act === 'add-food') addFoodLog();
    else if (act === 'remove-food') removeFoodLog(Number(btn.dataset.idx));
    else if (act === 'log-weight') logWeight();
    else if (act === 'calc-1rm') calc1RM();
    else if (act === 'toggle-theme') toggleTheme();
    else if (act === 'toggle-unit') toggleUnit();
    else if (act === 'export-csv') exportCSV();
    else if (act === 'open-delete-confirm') openDeleteConfirmModal();
    else if (act === 'confirm-delete-all') confirmDeleteAllData();
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'libSearch') renderLibrary();
    if (e.target.id === 'pickerQuery') renderPicker();
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'pickerMuscle' || e.target.id === 'pickerEquip') renderPicker();
    if (e.target.id === 'dietDateInput') { activeDietDate = e.target.value || todayKey(); renderAll(); }
    if (e.target.matches('.item-rest-select')) {
      const ei = Number(e.target.dataset.ei);
      if (activeSession?.items[ei]) { activeSession.items[ei].rest = Number(e.target.value); saveState(); }
    }
    if (e.target.matches('input[data-set-field]')) {
      const ei = Number(e.target.dataset.ei);
      const si = Number(e.target.dataset.si);
      updateSet(ei, si, e.target.dataset.setField, e.target.value);
    }
  });
}

function startCargaMax() {
  try {
    initSelects();
    bindEvents();
    renderAll();
    if (activeSession) openWorkoutOverlay();
  } catch (err) {
    console.error('CargaMax init error:', err);
    document.body.innerHTML = '<div style="padding:24px;color:#fff;background:#090A0F;font-family:sans-serif;"><h3>Erro ao inicializar o CargaMax</h3><p>' + String(err && err.message ? err.message : err) + '</p></div>';
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startCargaMax);
} else {
  startCargaMax();
}
