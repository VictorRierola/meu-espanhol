/* --- EJERCICIOS --- */

/* ============================================================
   BANCO DE EJERCICIOS — arquitectura ampliada para preparación
   de examen (DELE/SIELE). A partir de aquí: taxonomía de
   microhabilidades, bancos de datos por destreza (gramática,
   vocabulario, auditiva, escritura, oral) y el motor de
   selección adaptativa / detección de debilidades. Todo esto
   es DATOS puros (sin JSX), separados de los componentes de UI
   que los consumen más abajo.
   ============================================================ */

export const SKILL_TAXONOMY = {
  gramatica: {
    label: "Gramática",
    skills: [
      {
        id: "ser-estar",
        label: "Ser e estar",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "articulos",
        label: "Artigos",
        levels: [
          "A1"
        ]
      },
      {
        id: "concordancia",
        label: "Gênero e número",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "presente",
        label: "Presente",
        levels: [
          "A1"
        ]
      },
      {
        id: "negacion",
        label: "Negação",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "preposiciones",
        label: "Preposições",
        levels: [
          "A1",
          "A2",
          "B1"
        ]
      },
      {
        id: "por-para",
        label: "Por e para",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "pronombres-objeto",
        label: "Pronomes de objeto",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "gustar",
        label: "Gustar e parecidos",
        levels: [
          "A2"
        ]
      },
      {
        id: "comparativos",
        label: "Comparativos e superlativos",
        levels: [
          "A2"
        ]
      },
      {
        id: "indefinido-imperfecto",
        label: "Indefinido e imperfecto",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "futuro",
        label: "Futuro",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "imperativo",
        label: "Imperativo",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "gerundio",
        label: "Gerúndio",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "perifrasis",
        label: "Perífrases verbais",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "preterito-perfecto",
        label: "Pretérito perfecto",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "condicional",
        label: "Condicional",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "subjuntivo-presente",
        label: "Subjuntivo presente",
        levels: [
          "B1"
        ]
      },
      {
        id: "subjuntivo-pasado",
        label: "Subjuntivo no passado",
        levels: [
          "B2",
          "C1"
        ]
      },
      {
        id: "condicionales",
        label: "Orações com si",
        levels: [
          "B1",
          "B2",
          "C1"
        ]
      },
      {
        id: "conectores",
        label: "Conectores",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "estilo-indirecto",
        label: "Discurso indireto",
        levels: [
          "B2"
        ]
      },
      {
        id: "voz-pasiva",
        label: "Passiva e impessoal com se",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "pluscuamperfecto",
        label: "Pluscuamperfecto",
        levels: [
          "B2"
        ]
      },
      {
        id: "registro",
        label: "Registro formal e informal",
        levels: [
          "B2",
          "C1"
        ]
      },
      {
        id: "pronombres-relativos",
        label: "Pronomes relativos",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "demostrativos-posesivos",
        label: "Demonstrativos e possessivos",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "adjetivos",
        label: "Adjetivos",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "numeros-cantidades",
        label: "Números e quantidades",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "interrogativos",
        label: "Perguntas",
        levels: [
          "A2"
        ]
      },
      {
        id: "ortografia",
        label: "Ortografia e acentos",
        levels: [
          "A2",
          "B1"
        ]
      }
    ]
  },
  vocabulario: {
    label: "Vocabulário",
    skills: [
      {
        id: "sinonimos",
        label: "Sinônimos",
        levels: [
          "A2",
          "B1",
          "B2"
        ]
      },
      {
        id: "antonimos",
        label: "Antônimos",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "colocaciones",
        label: "Combinações de palavras",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "expresiones-idiomaticas",
        label: "Expressões idiomáticas",
        levels: [
          "B1",
          "B2",
          "C1"
        ]
      },
      {
        id: "falsos-amigos",
        label: "Falsos amigos",
        levels: [
          "A1",
          "A2",
          "B1"
        ]
      },
      {
        id: "derivacion",
        label: "Famílias de palavras",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "registro-lexico",
        label: "Vocabulário formal e informal",
        levels: [
          "B1",
          "B2",
          "C1"
        ]
      },
      {
        id: "lexico-tematico",
        label: "Vocabulário por tema",
        levels: [
          "A1",
          "A2",
          "B1"
        ]
      },
      {
        id: "lexico-academico",
        label: "Vocabulário acadêmico e profissional",
        levels: [
          "B2",
          "C1"
        ]
      }
    ]
  },
  lectura: {
    label: "Leitura",
    skills: [
      {
        id: "idea-principal",
        label: "Ideia principal",
        levels: [
          "A2",
          "B1",
          "B2"
        ]
      },
      {
        id: "informacion-especifica",
        label: "Informação específica",
        levels: [
          "A1",
          "A2",
          "B1"
        ]
      },
      {
        id: "inferencia",
        label: "Inferências",
        levels: [
          "B1",
          "B2",
          "C1"
        ]
      },
      {
        id: "intencion-autor",
        label: "Intenção e tom do autor",
        levels: [
          "B2",
          "C1"
        ]
      },
      {
        id: "vocabulario-contexto",
        label: "Vocabulário pelo contexto",
        levels: [
          "A2",
          "B1",
          "B2"
        ]
      },
      {
        id: "relacion-parrafos",
        label: "Relação entre parágrafos",
        levels: [
          "B2",
          "C1"
        ]
      }
    ]
  },
  auditiva: {
    label: "Escuta",
    skills: [
      {
        id: "informacion-especifica-audio",
        label: "Informação específica no áudio",
        levels: [
          "A1",
          "A2",
          "B1"
        ]
      },
      {
        id: "idea-principal-audio",
        label: "Ideia principal no áudio",
        levels: [
          "A2",
          "B1",
          "B2"
        ]
      },
      {
        id: "inferencia-audio",
        label: "Inferência e atitude no áudio",
        levels: [
          "B1",
          "B2",
          "C1"
        ]
      },
      {
        id: "numeros-datos",
        label: "Números e horas no áudio",
        levels: [
          "A1",
          "A2"
        ]
      }
    ]
  },
  escritura: {
    label: "Escrita",
    skills: [
      {
        id: "texto-breve",
        label: "Mensagens curtas",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "correo-informal",
        label: "E-mails informais",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "narracion",
        label: "Contar experiências",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "correo-formal",
        label: "E-mails formais",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "opinion-escrita",
        label: "Textos de opinião",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "argumentacion-escrita",
        label: "Argumentação",
        levels: [
          "B2",
          "C1"
        ]
      }
    ]
  },
  oral: {
    label: "Fala",
    skills: [
      {
        id: "presentacion-personal",
        label: "Apresentação pessoal",
        levels: [
          "A1",
          "A2"
        ]
      },
      {
        id: "descripcion-oral",
        label: "Descrição",
        levels: [
          "A2",
          "B1"
        ]
      },
      {
        id: "narracion-oral",
        label: "Contar experiências em voz alta",
        levels: [
          "B1"
        ]
      },
      {
        id: "opinion-oral",
        label: "Defender opiniões",
        levels: [
          "B1",
          "B2"
        ]
      },
      {
        id: "interaccion-oral",
        label: "Interação e negociação",
        levels: [
          "B2",
          "C1"
        ]
      },
      {
        id: "argumentacion-oral",
        label: "Argumentação oral",
        levels: [
          "C1"
        ]
      }
    ]
  }
};

// Aplana SKILL_TAXONOMY en una lista simple { id, label, destreza, destrezaLabel, levels }.
export const ALL_SKILLS = Object.entries(SKILL_TAXONOMY).flatMap(([destreza, d]) =>
  d.skills.map((s) => ({ ...s, destreza, destrezaLabel: d.label }))
);
export const SKILL_BY_ID = Object.fromEntries(ALL_SKILLS.map((s) => [s.id, s]));


export const TEMA_TO_SKILL = {
  "ser / estar": "ser-estar",
  "por / para": "por-para",
  "Indefinido / Imperfecto": "indefinido-imperfecto",
  "Subjuntivo / Indicativo": "subjuntivo-presente",
  "Subjuntivo avanzado": "subjuntivo-pasado",
  "Futuro / Condicional": "futuro",
  Imperativo: "imperativo",
  "Pronombres de objeto": "pronombres-objeto",
  Preposiciones: "preposiciones",
  "Presente regular": "presente",
  "Registro académico y conectores": "conectores",
  "Registro formal": "registro",
  "Estilo indirecto": "estilo-indirecto",
  "Perífrasis verbales": "perifrasis",
  "Voz pasiva e impersonal": "voz-pasiva",
  "Comparativos y superlativos": "comparativos",
  "Pretérito perfecto compuesto": "preterito-perfecto",
  Artículos: "articulos",
  "Demostrativos y posesivos": "demostrativos-posesivos",
  "Adjetivos: posición y apócope": "adjetivos",
  Negación: "negacion",
  "Números y cantidades": "numeros-cantidades",
  "Preguntas: qué / cuál": "interrogativos",
  "Ortografía y acentuación": "ortografia",
  "Pronombres relativos": "pronombres-relativos",
  "Gustar y verbos similares": "gustar",
  "Oraciones condicionales": "condicionales"
};

export const TIPO_TO_DEFAULT_SKILL = {
  Diálogo: "informacion-especifica",
  Artigo: "idea-principal",
  História: "inferencia",
  "Situação cotidiana": "informacion-especifica"
};
