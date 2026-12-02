// ---------------------------------------------------------------------------
// Support tickets — shared fake data for the support module.
// All figures are illustrative. No Math.random / Date.now at module scope.
// ---------------------------------------------------------------------------

import { customers, team } from "@/data";

export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type TicketStatus = "Open" | "Pending" | "Resolved" | "Closed";

export const ticketPriorityLabels: Record<TicketPriority, string> = {
  Low: "낮음",
  Medium: "보통",
  High: "높음",
  Urgent: "긴급",
};

export const ticketStatusLabels: Record<TicketStatus, string> = {
  Open: "접수",
  Pending: "대기 중",
  Resolved: "해결 완료",
  Closed: "종료",
};

const ticketCategoryLabels = new Map([
  ["Bug", "오류"],
  ["Billing", "결제"],
  ["How-to", "사용 방법"],
  ["Feature Request", "기능 요청"],
  ["Account", "계정"],
  ["API", "API"],
  ["Performance", "성능"],
  ["Sales", "영업"],
  ["General", "일반"],
]);

export function ticketCategoryLabel(category: string) {
  return ticketCategoryLabels.get(category) ?? category;
}

export type TicketMessage = {
  id: string;
  author: string;
  avatar: string;
  role: "requester" | "agent";
  time: string;
  body: string;
};

export type Ticket = {
  id: string;
  subject: string;
  requester: string;
  requesterEmail: string;
  requesterAvatar: string;
  company: string;
  priority: TicketPriority;
  status: TicketStatus;
  category: string;
  assignee: string;
  assigneeAvatar: string;
  created: string;
  updated: string;
  tags: string[];
  messages: TicketMessage[];
};

// Support agents (pulled from the team directory in @/data).
const agents = {
  hannah: team[5], // Hannah Kim — Customer Success Lead
  priya: team[3], // Priya Nair — Product Designer (billing specialist)
  emma: team[7], // Emma Novak — Frontend Engineer
  marcus: team[2], // Marcus Chen — Staff Engineer
  omar: team[8], // Omar Haddad — DevOps Engineer
};

type Raw = {
  id: string;
  subject: string;
  requester: (typeof customers)[number];
  agent: (typeof team)[number];
  priority: TicketPriority;
  status: TicketStatus;
  category: string;
  created: string;
  updated: string;
  tags: string[];
  thread: { from: "requester" | "agent"; time: string; body: string }[];
};

const raw: Raw[] = [
  {
    id: "TKT-2048",
    subject: "분석 데이터를 CSV로 내보낼 수 없음",
    requester: customers[0],
    agent: agents.hannah,
    priority: "High",
    status: "Open",
    category: "Bug",
    created: "2026-07-16",
    updated: "2026-07-17",
    tags: ["analytics", "export", "csv"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 16일 · 오전 9:12",
        body: "분석 페이지에서 ‘CSV로 내보내기’를 눌러도 파일이 다운로드되지 않습니다. 버튼이 잠깐 로딩 상태였다가 원래대로 돌아옵니다. Chrome과 Safari에서 모두 같은 증상입니다.",
      },
      {
        from: "agent",
        time: "2026년 7월 16일 · 오전 9:40",
        body: "자세히 알려 주셔서 감사합니다. 보고서의 행 수가 대략 얼마인지 알려 주시겠어요? 조회 기간이 아주 길면 백그라운드에서 파일을 준비하는 동안 로딩 표시가 멈추는 경우가 있습니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 16일 · 오전 10:05",
        body: "최근 90일 데이터로 약 4만 행 정도입니다. 7일로 줄이면 정상적으로 다운로드되니 말씀하신 대로 데이터 크기와 관련된 것 같습니다.",
      },
      {
        from: "agent",
        time: "2026년 7월 17일 · 오전 8:22",
        body: "확인 감사합니다. 약 2만 5천 행이 넘을 때 문제가 재현되어 개발팀에 전달했습니다. 수정 전까지는 월별로 나눠서 내보내 주세요. 문의를 열어 두고 수정 사항이 반영되는 대로 알려 드리겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2049",
    subject: "이번 달 Pro 요금이 두 번 청구됨",
    requester: customers[4],
    agent: agents.priya,
    priority: "Urgent",
    status: "Open",
    category: "Billing",
    created: "2026-07-17",
    updated: "2026-07-17",
    tags: ["billing", "duplicate-charge", "refund"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 17일 · 오전 7:48",
        body: "같은 날 Pro 구독 요금 $49가 두 번 결제되었습니다. 은행 거래 내역에도 두 건이 모두 표시됩니다. 중복 결제 건을 환불해 주실 수 있나요?",
      },
      {
        from: "agent",
        time: "2026년 7월 17일 · 오전 8:10",
        body: "계정에서 중복 결제 승인을 확인해 즉시 환불을 요청했습니다. 두 번째 $49 결제는 영업일 기준 3~5일 내에 취소됩니다. 처리되면 이 문의로 알려 드리겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2050",
    subject: "워크스페이스에 팀원을 초대하는 방법",
    requester: customers[8],
    agent: agents.emma,
    priority: "Low",
    status: "Resolved",
    category: "How-to",
    created: "2026-07-15",
    updated: "2026-07-17",
    tags: ["onboarding", "team", "invites"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 15일 · 오후 2:31",
        body: "최근 요금제를 변경했고 동료 두 명을 추가하려고 합니다. 초대를 보낼 수 있는 메뉴가 어디에 있나요?",
      },
      {
        from: "agent",
        time: "2026년 7월 15일 · 오후 2:52",
        body: "Pro 요금제를 이용해 주셔서 감사합니다. 설정에서 ‘팀원’의 ‘초대’를 선택하고 이메일 주소와 역할을 지정하세요. 팀원에게 7일 동안 유효한 가입 링크가 이메일로 발송됩니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 17일 · 오전 9:05",
        body: "안내해 주신 대로 하니 두 명 모두 가입했습니다. 빠른 도움 감사합니다!",
      },
      {
        from: "agent",
        time: "2026년 7월 17일 · 오전 9:11",
        body: "문의를 해결 완료로 표시하겠습니다. 추가로 문제가 생기면 언제든 문의를 다시 열어 주세요.",
      },
    ],
  },
  {
    id: "TKT-2051",
    subject: "SSO 로그인 시 리디렉션이 반복됨",
    requester: customers[12],
    agent: agents.marcus,
    priority: "Urgent",
    status: "Pending",
    category: "Bug",
    created: "2026-07-14",
    updated: "2026-07-16",
    tags: ["sso", "saml", "auth"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 14일 · 오전 11:20",
        body: "오늘 아침부터 팀 전체가 Okta SSO로 로그인할 수 없습니다. 로그인 화면과 Okta 사이를 계속 오가다가 리디렉션 횟수가 너무 많다는 오류가 발생합니다.",
      },
      {
        from: "agent",
        time: "2026년 7월 14일 · 오전 11:44",
        body: "리디렉션이 반복될 때는 ACS URL이나 ID 공급자의 시간 차이를 확인해야 합니다. Okta에 설정된 정확한 ACS URL을 보내 주시면 확인하겠습니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 15일 · 오전 8:30",
        body: "Okta 앱에 설정된 ACS URL은 https://app.orbynadmin.com/auth/saml/callback 입니다. 올바른 주소인지 확인해 주세요.",
      },
      {
        from: "agent",
        time: "2026년 7월 16일 · 오전 10:02",
        body: "주소는 정확합니다. 서버 설정에서 인증 응답의 유효 시간 범위를 넓혔습니다. 다시 시도해 주시겠어요? 확인해 주실 때까지 문의는 대기 상태로 두겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2052",
    subject: "기능 요청: 내보낸 보고서의 다크 모드",
    requester: customers[16],
    agent: agents.hannah,
    priority: "Low",
    status: "Open",
    category: "Feature Request",
    created: "2026-07-13",
    updated: "2026-07-15",
    tags: ["reports", "dark-mode", "feature"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 13일 · 오후 4:10",
        body: "앱의 다크 모드는 마음에 듭니다. 내보낸 PDF 보고서에도 다크 모드를 적용할 수 있을까요? 어두운 테마의 발표 자료에 보고서를 넣어서 공유하고 있습니다.",
      },
      {
        from: "agent",
        time: "2026년 7월 15일 · 오전 9:18",
        body: "제안 감사합니다. 제품 개선 목록에 추가하고, 채택될 경우 안내해 드릴 수 있도록 계정을 연결했습니다. 수요를 확인할 수 있도록 문의는 열어 두겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2053",
    subject: "모바일 데이터에서 대시보드 로딩이 느림",
    requester: customers[20],
    agent: agents.omar,
    priority: "Medium",
    status: "Pending",
    category: "Performance",
    created: "2026-07-12",
    updated: "2026-07-16",
    tags: ["performance", "mobile", "dashboard"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 12일 · 오후 1:05",
        body: "휴대폰에서 4G로 접속하면 대시보드를 여는 데 15초 이상 걸립니다. 데스크톱에서 Wi-Fi로 접속하면 바로 열립니다. 모바일에서 로딩을 줄일 방법이 있을까요?",
      },
      {
        from: "agent",
        time: "2026년 7월 12일 · 오후 1:39",
        body: "제보 감사합니다. 현재 대시보드는 많은 차트 데이터를 처음에 불러옵니다. 화면 아래쪽 위젯은 보일 때 불러오도록 개선하고 있습니다. 테스트 대상 기기인지 확인할 수 있도록 기기 모델을 알려 주시겠어요?",
      },
      {
        from: "requester",
        time: "2026년 7월 16일 · 오전 8:50",
        body: "iOS 18이 설치된 iPhone 14입니다. 베타 버전이 있으면 테스트해 보겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2054",
    subject: "비밀번호 재설정 이메일이 오지 않음",
    requester: customers[24],
    agent: agents.emma,
    priority: "Medium",
    status: "Resolved",
    category: "Account",
    created: "2026-07-15",
    updated: "2026-07-17",
    tags: ["account", "email", "password"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 15일 · 오후 6:22",
        body: "비밀번호 재설정을 네 번 요청했지만 스팸함에도 이메일이 없습니다. 계정에 로그인할 수 없습니다.",
      },
      {
        from: "agent",
        time: "2026년 7월 15일 · 오후 6:40",
        body: "이전 발송이 반송되면서 이메일 주소가 임시 발송 제외 목록에 들어갔습니다. 목록에서 해제하고 재설정 링크를 다시 보냈으니 1분 안에 도착할 예정입니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 17일 · 오전 7:15",
        body: "이메일을 받고 다시 로그인했습니다. 빠르게 처리해 주셔서 감사합니다.",
      },
    ],
  },
  {
    id: "TKT-2055",
    subject: "청구서 PDF에 잘못된 세율이 표시됨",
    requester: customers[28],
    agent: agents.priya,
    priority: "High",
    status: "Open",
    category: "Billing",
    created: "2026-07-16",
    updated: "2026-07-16",
    tags: ["billing", "invoice", "tax"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 16일 · 오전 10:48",
        body: "최신 청구서에 부가가치세가 8%로 표시되지만 저희 지역 세율은 20%입니다. 세율이 수정되어야 회계팀에서 처리할 수 있습니다. 청구서를 다시 발행해 주시겠어요?",
      },
      {
        from: "agent",
        time: "2026년 7월 16일 · 오전 11:20",
        body: "주소 변경 후 결제 프로필의 세금 적용 지역이 갱신되지 않은 것으로 보입니다. 지금 수정 중이며 오늘 중으로 올바른 세율을 적용한 청구서를 다시 발행하겠습니다.",
      },
    ],
  },
  {
    id: "TKT-2056",
    subject: "API 호출 시 429 요청 한도 초과 오류",
    requester: customers[32],
    agent: agents.marcus,
    priority: "High",
    status: "Pending",
    category: "API",
    created: "2026-07-13",
    updated: "2026-07-15",
    tags: ["api", "rate-limit", "integration"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 13일 · 오전 9:02",
        body: "동기화 작업의 요청량은 그대로인데 이번 주부터 HTTP 429 응답이 발생합니다. 최근에 요청 한도가 변경되었나요?",
      },
      {
        from: "agent",
        time: "2026년 7월 13일 · 오전 9:35",
        body: "서비스 보호를 위해 단시간 요청 한도를 낮췄습니다. 현재 연동 작업은 실행할 때마다 1초 안에 약 200건을 요청합니다. 재시도 간격을 점차 늘리거나 호출을 초당 약 50건으로 분산해 주세요. 재시도 예제 코드도 보내 드릴 수 있습니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 15일 · 오후 2:14",
        body: "예제 코드를 보내 주시면 감사하겠습니다. 저희는 Node를 사용합니다.",
      },
    ],
  },
  {
    id: "TKT-2057",
    subject: "Enterprise 요금제 변경 견적 요청",
    requester: customers[36],
    agent: agents.hannah,
    priority: "Medium",
    status: "Closed",
    category: "Sales",
    created: "2026-07-10",
    updated: "2026-07-14",
    tags: ["sales", "enterprise", "quote"],
    thread: [
      {
        from: "requester",
        time: "2026년 7월 10일 · 오후 3:28",
        body: "현재 Pro 요금제로 18명이 사용 중입니다. SSO와 감사 로그 때문에 Enterprise로 전환을 검토하고 있습니다. 약 40명 기준의 견적을 보내 주실 수 있나요?",
      },
      {
        from: "agent",
        time: "2026년 7월 10일 · 오후 4:02",
        body: "SSO와 감사 로그, 우선 지원이 포함된 Enterprise 40인 견적을 이메일로 보냈습니다. 원하시는 시간에 통화로 설명해 드릴 수 있습니다.",
      },
      {
        from: "requester",
        time: "2026년 7월 14일 · 오전 11:00",
        body: "견적을 받아 구매팀에 전달했습니다. 계약 확정은 담당 매니저에게 연락해 진행하겠습니다. 감사합니다!",
      },
      {
        from: "agent",
        time: "2026년 7월 14일 · 오전 11:15",
        body: "확인 감사합니다. 이 문의는 우선 종료하겠습니다. 추가로 필요한 사항이 있으면 언제든 연락해 주세요.",
      },
    ],
  },
];

export const tickets: Ticket[] = raw.map((t) => ({
  id: t.id,
  subject: t.subject,
  requester: t.requester.name,
  requesterEmail: t.requester.email,
  requesterAvatar: t.requester.avatar,
  company: t.requester.company,
  priority: t.priority,
  status: t.status,
  category: t.category,
  assignee: t.agent.name,
  assigneeAvatar: t.agent.avatar,
  created: t.created,
  updated: t.updated,
  tags: t.tags,
  messages: t.thread.map((m, i) => ({
    id: `${t.id}-M${i + 1}`,
    author: m.from === "requester" ? t.requester.name : t.agent.name,
    avatar: m.from === "requester" ? t.requester.avatar : t.agent.avatar,
    role: m.from,
    time: m.time,
    body: m.body,
  })),
}));

export const getTicketById = (id: string) => tickets.find((t) => t.id === id);
