// GET /api/word                     → 전체에서 랜덤 1개
// GET /api/word?category=청구항표현   → 해당 분류에서만 랜덤 1개
// GET /api/word?exclude=claim        → 방금 본 표현은 제외하고 뽑기 (선택)

const WORDS = [
  // ── 기본 용어 ─────────────────────────────────────────
  {
    term: "claim",
    meaning: "청구항 — 특허로 보호받고자 하는 사항을 적은 각 항",
    category: "기본 용어",
    example: "The scope of protection is determined by the claims, interpreted in light of the description.",
  },
  {
    term: "prior art",
    meaning: "선행기술 — 출원 전에 이미 공개된 기술",
    category: "기본 용어",
    example: "The examiner cited D1 as the closest prior art against claim 1.",
  },
  {
    term: "specification",
    meaning: "명세서 — 발명의 설명, 청구범위 등을 담은 출원 서류",
    category: "기본 용어",
    example: "Support for the amended feature can be found in paragraph [0045] of the specification as filed.",
  },
  {
    term: "embodiment",
    meaning: "실시예(실시형태) — 발명을 구체적으로 구현한 예",
    category: "기본 용어",
    example: "In another embodiment, the sensor unit is disposed on the lower surface of the housing.",
  },
  {
    term: "priority date",
    meaning: "우선일 — 우선권 주장의 기초가 된 출원의 출원일",
    category: "기본 용어",
    example: "D2 was published after the priority date and therefore does not constitute prior art under Article 54(2) EPC.",
  },
  {
    term: "applicant",
    meaning: "출원인",
    category: "기본 용어",
    example: "The applicant respectfully disagrees with the examiner's interpretation of D1.",
  },
  {
    term: "novelty",
    meaning: "신규성",
    category: "기본 용어",
    example: "Since D1 does not disclose the feature of a curved electrode, the subject matter of claim 1 is novel.",
  },
  {
    term: "inventive step",
    meaning: "진보성 (미국에서는 non-obviousness)",
    category: "기본 용어",
    example: "The combination of D1 and D2 would not lead the skilled person to the claimed invention; therefore, claim 1 involves an inventive step.",
  },
  {
    term: "person skilled in the art",
    meaning: "통상의 기술자(당업자) — 그 기술분야에서 통상의 지식을 가진 사람",
    category: "기본 용어",
    example: "Such a modification would not have been obvious to a person skilled in the art at the time of filing.",
  },
  {
    term: "infringement",
    meaning: "침해 — 권리 없이 특허발명을 실시하는 것",
    category: "기본 용어",
    example: "The accused product falls within the scope of claim 1 and therefore constitutes literal infringement.",
  },

  // ── 심사·절차 ─────────────────────────────────────────
  {
    term: "office action",
    meaning: "의견제출통지서(거절이유통지) — 심사관이 거절이유를 알리는 통지",
    category: "심사·절차",
    example: "In the office action dated March 3, 2026, claims 1–10 were rejected as lacking an inventive step.",
  },
  {
    term: "amendment",
    meaning: "보정 — 명세서·청구범위 등을 고치는 절차",
    category: "심사·절차",
    example: "Claim 1 has been amended to incorporate the features of original claim 3.",
  },
  {
    term: "response to office action",
    meaning: "의견서 — 거절이유에 대해 출원인이 제출하는 반박·설명 서면",
    category: "심사·절차",
    example: "In this response to the office action, the applicant submits amended claims together with the following arguments.",
  },
  {
    term: "notice of allowance",
    meaning: "특허결정(등록결정) 통지 — 미국 실무 용어",
    category: "심사·절차",
    example: "A notice of allowance was issued, and the issue fee must be paid within three months.",
  },
  {
    term: "decision to reject",
    meaning: "거절결정",
    category: "심사·절차",
    example: "The applicant intends to file an appeal against the decision to reject within the statutory period.",
  },
  {
    term: "request for examination",
    meaning: "심사청구",
    category: "심사·절차",
    example: "A request for examination must be filed within three years from the filing date in Korea.",
  },
  {
    term: "divisional application",
    meaning: "분할출원",
    category: "심사·절차",
    example: "The applicant reserves the right to pursue the deleted subject matter in a divisional application.",
  },
  {
    term: "priority claim",
    meaning: "우선권 주장",
    category: "심사·절차",
    example: "This application includes a priority claim to Korean Patent Application No. 10-2025-0012345.",
  },
  {
    term: "national phase entry",
    meaning: "국내단계 진입 — PCT 국제출원을 각국 절차로 옮기는 것",
    category: "심사·절차",
    example: "The deadline for national phase entry in the United States is 30 months from the priority date.",
  },
  {
    term: "annuity",
    meaning: "연차료(특허 유지료)",
    category: "심사·절차",
    example: "Please be advised that the 4th-year annuity for the above patent is due by June 30, 2027.",
  },

  // ── 청구항 표현 ───────────────────────────────────────
  {
    term: "comprising",
    meaning: "~를 포함하는 (개방형 전이구 — 다른 구성의 추가를 배제하지 않음)",
    category: "청구항 표현",
    example: "1. A display device comprising: a substrate; a thin-film transistor disposed on the substrate; and a light-emitting element.",
  },
  {
    term: "consisting of",
    meaning: "~로 이루어진 (폐쇄형 전이구 — 기재된 구성 외에는 배제)",
    category: "청구항 표현",
    example: "An alloy consisting of 70 wt% copper and 30 wt% zinc.",
  },
  {
    term: "consisting essentially of",
    meaning: "본질적으로 ~로 이루어진 (반폐쇄형 전이구)",
    category: "청구항 표현",
    example: "A composition consisting essentially of compound A and a pharmaceutically acceptable carrier.",
  },
  {
    term: "wherein",
    meaning: "~이고, 상기 ~는 …인 (구성을 추가로 한정할 때 쓰는 표현)",
    category: "청구항 표현",
    example: "The device of claim 1, wherein the first electrode has a thickness of 10 to 50 nm.",
  },
  {
    term: "independent claim",
    meaning: "독립항 — 다른 청구항을 인용하지 않는 청구항",
    category: "청구항 표현",
    example: "Independent claims 1 and 12 have been amended to recite the feature of a flexible substrate.",
  },
  {
    term: "dependent claim",
    meaning: "종속항 — 다른 청구항을 인용하여 한정하는 청구항",
    category: "청구항 표현",
    example: "Dependent claims 2–9 are patentable at least by virtue of their dependency on claim 1.",
  },
  {
    term: "according to claim 1",
    meaning: "제1항에 있어서 — 종속항의 인용 표현",
    category: "청구항 표현",
    example: "3. The method according to claim 1, further comprising heating the mixture to 80°C.",
  },
  {
    term: "said",
    meaning: "상기 — 앞서 기재된 구성을 다시 가리킬 때 (현재는 'the'를 더 많이 씀)",
    category: "청구항 표현",
    example: "a housing having an opening, said opening being covered by a transparent cover.",
  },
  {
    term: "characterized in that",
    meaning: "~를 특징으로 하는 (전제부와 특징부를 구분하는 표현, 유럽식 two-part form)",
    category: "청구항 표현",
    example: "A battery pack including a plurality of cells, characterized in that a cooling channel is formed between adjacent cells.",
  },
  {
    term: "means for",
    meaning: "~를 위한 수단 (기능식 청구항, 미국 35 U.S.C. §112(f))",
    category: "청구항 표현",
    example: "means for detecting a position of the vehicle, and means for transmitting the detected position to a server.",
  },
];

// "청구항표현", "청구항 표현", "심사절차", "심사·절차" 모두 같은 분류로 인식
const normalize = (s) => String(s).replace(/[\s·・.\-_]/g, "").toLowerCase();

const CATEGORIES = [...new Set(WORDS.map((w) => w.category))];

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  // 랜덤 응답이므로 CDN·브라우저 캐시를 막는다
  res.setHeader("Cache-Control", "no-store");

  const { category, exclude } = req.query || {};
  let pool = WORDS;

  if (category && normalize(category) !== "전체") {
    pool = WORDS.filter((w) => normalize(w.category) === normalize(category));
    if (pool.length === 0) {
      return res.status(400).json({
        error: `알 수 없는 분류입니다: ${category}`,
        categories: CATEGORIES,
      });
    }
  }

  if (exclude && pool.length > 1) {
    pool = pool.filter((w) => w.term !== exclude);
  }

  const word = pool[Math.floor(Math.random() * pool.length)];
  res.status(200).json(word);
};
