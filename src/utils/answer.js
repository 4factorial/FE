export const scopes = ["전체 공지", "일반공지", "학사공지"];

/** @param {string} q
 * @param {import('../types/chat').Scope} s */
export function answer(q, s, notices, challenge) {
  const query = q.replace(/\s/g, "").toLowerCase();
  const rows = notices.filter((p) => !s || s === p[0]);
  const keys = [
    "공모전",
    "계절학기",
    "졸업인증",
    "식당",
    "휴학",
    "복수전공",
    "부전공",
    "전과",
    "성적",
    "강의평가",
    "동아리",
    "학점교류",
    "융합전공",
    "졸업사정",
    "영어",
    "학기재수",
    "캠프",
    "자격증",
    "학사관",
    "사이버강좌",
    "전공변경",
    "서류양식",
    "졸업",
    "모집",
  ];
  const key =
    keys.find((k) => query.includes(k)) ||
    (/builders|챌린지/.test(query)
      ? "builders"
      : /학식/.test(query)
        ? "식당"
        : query);
  const found = rows
    .filter((p) => p[1].replace(/\s/g, "").toLowerCase().includes(key))
    .slice(0, 4);
  if (found.includes(challenge) && /ai|빌더|챌린지|builders|예선/.test(query)) {
    return [
      "KAU AI Builders Challenge 예선 제출 마감은 2027년 1월 10일(일) 23시 59분이에요.\n\n중간보고서, 참가서약서, 프로토타입, 발표 영상, 소스코드를 ZIP 파일 하나로 묶어 제출하세요. 사전 신청 마감은 2026년 12월 18일이었어요.",
      [challenge],
    ];
  }
  return [
    found.length
      ? "관련 공지 " +
        found.length +
        "건을 찾았어요. 자세한 일정과 신청 조건은 원문에서 확인해 주세요."
      : "저장된 공지에서 확인할 수 없어요. 검색 범위를 바꾸거나 아래 게시판에서 직접 확인해 주세요.",
    found.length
      ? found
      : [
          [1, "일반공지 게시판", "notice.php"],
          [2, "학사공지 게시판", "acdnoti.php"],
        ].filter((p) => !s || s === p[0]),
  ];
}
