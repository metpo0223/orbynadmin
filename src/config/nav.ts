import {
  IconLayoutDashboard,
  IconChartBar,
  IconShoppingCart,
  IconUsers,
  IconCreditCard,
  IconBox,
  IconMessageCircle,
  IconLayoutKanban,
  IconCalendarEvent,
  IconChecklist,
  IconMail,
  IconUserCircle,
  IconSettings,
  IconTag,
  IconFileInvoice,
  IconLockAccess,
  IconHelpCircle,
  IconSparkles,
  IconFolders,
  IconUsersGroup,
  IconActivity,
  IconPuzzle,
  IconBell,
  IconNotes,
  IconFolder,
  IconTable,
  IconChartPie,
  IconForms,
  IconComponents,
  IconMoodEmpty,
  IconRocket,
  IconWorld,
  IconAlertTriangle,
  IconReportAnalytics,
  IconCategory,
  IconPackages,
  IconDiscount2,
  IconTruck,
  IconStar,
  IconShoppingBag,
  IconShieldLock,
  IconAddressBook,
  IconLifebuoy,
  IconArticle,
  IconCode,
  IconSearch,
  IconCoin,
  IconStethoscope,
  IconTruckDelivery,
  IconBriefcase,
  IconBuildingSkyscraper,
  type Icon,
} from "@tabler/icons-react";

export type Workspace = {
  name: string;
  plan: string;
  icon: Icon;
};

export const workspaces: Workspace[] = [
  { name: "OrbynAdmin", plan: "기업용", icon: IconSparkles },
  { name: "Vertex Labs", plan: "스타트업", icon: IconRocket },
  { name: "Northwind", plan: "무료", icon: IconWorld },
];

export type NavChild = { title: string; url: string };

export type NavItem = {
  title: string;
  url?: string;
  icon?: Icon;
  badge?: string;
  items?: NavChild[];
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    label: "대시보드",
    items: [
      { title: "종합 현황", url: "/dashboard", icon: IconLayoutDashboard },
      { title: "분석", url: "/dashboard/analytics", icon: IconChartBar },
      { title: "보고서", url: "/reports", icon: IconReportAnalytics },
      { title: "쇼핑몰 운영", url: "/dashboard/ecommerce", icon: IconShoppingCart },
      { title: "CRM", url: "/dashboard/crm", icon: IconUsers },
      { title: "가상자산", url: "/dashboard/crypto", icon: IconCoin, badge: "신규" },
      { title: "보건·의료", url: "/dashboard/healthcare", icon: IconStethoscope },
      { title: "물류", url: "/dashboard/logistics", icon: IconTruckDelivery },
      { title: "인사 관리", url: "/dashboard/hr", icon: IconBriefcase },
      { title: "부동산", url: "/dashboard/real-estate", icon: IconBuildingSkyscraper },
    ],
  },
  {
    label: "쇼핑몰 운영",
    items: [
      {
        title: "상품",
        icon: IconBox,
        items: [
          { title: "전체 상품", url: "/products" },
          { title: "온라인 매장", url: "/storefront" },
          { title: "상품 등록", url: "/products/new" },
        ],
      },
      {
        title: "주문",
        icon: IconShoppingCart,
        items: [
          { title: "전체 주문", url: "/orders" },
          { title: "주문 생성", url: "/orders/new" },
        ],
      },
      {
        title: "고객",
        icon: IconUsers,
        items: [
          { title: "전체 고객", url: "/customers" },
          { title: "고객 추가", url: "/customers/new" },
        ],
      },
      { title: "카테고리", url: "/categories", icon: IconCategory },
      { title: "재고", url: "/inventory", icon: IconPackages },
      { title: "할인", url: "/discounts", icon: IconDiscount2 },
      { title: "배송", url: "/shipping", icon: IconTruck },
      { title: "구매 후기", url: "/reviews", icon: IconStar },
      {
        title: "청구서",
        icon: IconFileInvoice,
        items: [
          { title: "전체 청구서", url: "/invoices" },
          { title: "청구서 작성", url: "/invoices/new" },
        ],
      },
      {
        title: "결제",
        icon: IconShoppingBag,
        items: [
          { title: "장바구니", url: "/cart" },
          { title: "결제", url: "/checkout" },
        ],
      },
    ],
  },
  {
    label: "작업 공간",
    items: [
      { title: "프로젝트", url: "/projects", icon: IconFolders, badge: "6" },
      { title: "팀", url: "/team", icon: IconUsersGroup },
      { title: "역할과 권한", url: "/roles", icon: IconShieldLock },
      { title: "연락처", url: "/contacts", icon: IconAddressBook },
      { title: "활동 기록", url: "/activity", icon: IconActivity },
    ],
  },
  {
    label: "앱",
    items: [
      { title: "AI 도우미", url: "/apps/ai-chat", icon: IconSparkles, badge: "신규" },
      { title: "채팅", url: "/apps/chat", icon: IconMessageCircle },
      { title: "메일", url: "/apps/mail", icon: IconMail, badge: "5" },
      { title: "캘린더", url: "/apps/calendar", icon: IconCalendarEvent },
      { title: "칸반 보드", url: "/apps/kanban", icon: IconLayoutKanban },
      { title: "할 일", url: "/apps/tasks", icon: IconChecklist },
      { title: "메모", url: "/apps/notes", icon: IconNotes },
      { title: "파일 관리", url: "/apps/file-manager", icon: IconFolder },
      {
        title: "블로그",
        icon: IconArticle,
        items: [
          { title: "전체 게시글", url: "/blog" },
          { title: "글 작성", url: "/blog/new" },
        ],
      },
    ],
  },
  {
    label: "계정",
    items: [
      { title: "프로필", url: "/profile", icon: IconUserCircle },
      { title: "설정", url: "/settings", icon: IconSettings },
      { title: "알림", url: "/notifications", icon: IconBell, badge: "3" },
      { title: "개발자 도구", url: "/developers", icon: IconCode },
      { title: "외부 서비스 연동", url: "/integrations", icon: IconPuzzle },
    ],
  },
  {
    label: "기타 페이지",
    items: [
      { title: "요금제", url: "/pricing", icon: IconTag },
      { title: "검색 결과", url: "/search", icon: IconSearch },
      { title: "고객 지원", url: "/support", icon: IconLifebuoy },
      { title: "도움말", url: "/help", icon: IconHelpCircle },
      {
        title: "인증 화면",
        icon: IconLockAccess,
        items: [
          { title: "로그인", url: "/login" },
          { title: "회원가입", url: "/register" },
          { title: "비밀번호 찾기", url: "/forgot-password" },
          { title: "비밀번호 재설정", url: "/reset-password" },
          { title: "인증 코드 확인", url: "/verify-otp" },
          { title: "잠금 화면", url: "/lock" },
        ],
      },
      {
        title: "오류 페이지",
        icon: IconAlertTriangle,
        items: [
          { title: "404 · 페이지를 찾을 수 없음", url: "/errors/404" },
          { title: "403 · 접근 권한 없음", url: "/errors/403" },
          { title: "500 · 서버 오류", url: "/errors/500" },
          { title: "503 · 서비스 이용 불가", url: "/errors/503" },
          { title: "점검 중", url: "/maintenance" },
          { title: "공개 예정", url: "/coming-soon" },
        ],
      },
    ],
  },
  {
    label: "UI 예제",
    items: [
      { title: "데이터 표", url: "/examples/data-table", icon: IconTable },
      { title: "차트", url: "/examples/charts", icon: IconChartPie },
      { title: "입력 양식", url: "/examples/forms", icon: IconForms },
      { title: "UI 구성 요소", url: "/examples/components", icon: IconComponents },
      { title: "빈 화면", url: "/examples/empty-states", icon: IconMoodEmpty },
      { title: "소개 페이지", url: "/landing", icon: IconWorld },
      { title: "시작 안내", url: "/onboarding", icon: IconRocket },
    ],
  },
];
