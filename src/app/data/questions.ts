export interface Question {
  id: number;
  caregiverText: string;
  seniorText: string;
}

export const questions: Question[] = [
  {
    id: 1,
    caregiverText: "Ví Váš blízký, jaký je dnes den nebo alespoň přibližně, jaké je období?",
    seniorText: "Vím, jaký je dnes den nebo alespoň přibližně jaké je období?"
  },
  {
    id: 2,
    caregiverText: "Pamatuje si, co dělal/a před chvílí (např. co jedl/a, s kým mluvil/a)?",
    seniorText: "Pamatuji si, co jsem dělal/a před chvílí?"
  },
  {
    id: 3,
    caregiverText: "Rozumí jednoduchým pokynům (např. přečtěte a doplňte, spojte dvojice)?",
    seniorText: "Rozumím jednoduchým pokynům, co si přečtu?"
  },
  {
    id: 4,
    caregiverText: "Vydrží se soustředit na jednu činnost alespoň 5–10 minut?",
    seniorText: "Vydržím se soustředit alespoň 5–10 minut?"
  },
  {
    id: 5,
    caregiverText: "Zvládne běžné každodenní úkoly (oblékání, příprava jídla, pochůzky)?",
    seniorText: "Zvládnu běžné věci jako oblékání či svačinu?"
  },
  {
    id: 6,
    caregiverText: "Dokáže se srozumitelně vyjádřit a najít správná slova?",
    seniorText: "Dokážu se vyjádřit a najít správná slova?"
  }
];

export interface Answer {
  label: string;
  value: number;
}

export const answers: Answer[] = [
  { label: "Nemá s tím problém", value: 1 },
  { label: "Někdy mu/jí to dělá potíže", value: 3 },
  { label: "Často mu/jí to dělá potíže", value: 5 },
  { label: "Neorientuje se", value: 7 }
];

export const seniorAnswers: Answer[] = [
  { label: "Nemám s tím problém", value: 1 },
  { label: "Někdy mi to dělá potíže", value: 3 },
  { label: "Často mi to dělá potíže", value: 5 },
  { label: "Neorientuji se", value: 7 }
];

export interface Topic {
  id: string;
  label: string;
  icon: string;
}

export const topics: Topic[] = [
  { id: "cooking", label: "Kuchyně a vaření", icon: "🍲" },
  { id: "nature", label: "Příroda a zahrada", icon: "🌿" },
  { id: "oldtimes", label: "Staré časy a řemesla", icon: "🛠️" },
  { id: "music", label: "Hudba a film", icon: "🎵" }
];

export interface AssessmentResult {
  score: number;
  category: string;
  level: number;
  recommendation: string;
}

export function calculateResult(totalScore: number): AssessmentResult {
  if (totalScore >= 0 && totalScore <= 6) {
    return {
      score: totalScore,
      category: "Velmi mírné postižení",
      level: 1,
      recommendation: "Doporučujeme standardní sešit s běžnými cvičeními."
    };
  } else if (totalScore >= 7 && totalScore <= 20) {
    return {
      score: totalScore,
      category: "Lehké postižení",
      level: 2,
      recommendation: "Doporučujeme sešit úrovně 2 s jednoduchými cvičeními."
    };
  } else if (totalScore >= 21 && totalScore <= 32) {
    return {
      score: totalScore,
      category: "Střední postižení",
      level: 3,
      recommendation: "Doporučujeme sešit úrovně 3 s většími obrázky a jasnými pokyny."
    };
  } else if (totalScore >= 33 && totalScore <= 42) {
    return {
      score: totalScore,
      category: "Těžké postižení",
      level: 4,
      recommendation: "Doporučujeme sešit úrovně 4 s velmi jednoduchými cvičeními a velkými obrázky."
    };
  } else {
    // Fallback pro neočekávané hodnoty
    return {
      score: totalScore,
      category: "Neplatné skóre",
      level: 1,
      recommendation: "Prosím zkontrolujte vyplnění formuláře."
    };
  }
}
