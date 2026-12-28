import { loadComponentLabels } from '../../../i18n/messages';
import { cache } from 'react';
import type { Locale } from '@/i18n';
import { catalogData, projectData } from './catalog-data';

export const categories = {
  inputs:
    'button checkbox switch radio-group select combobox field fieldset editable number-input password-input pin-input tags-input slider angle-slider rating-group color-picker date-input date-picker signature-pad file-upload toggle toggle-group segment-group',
  feedback: 'toast dialog tooltip callout progress-linear progress-circular skeleton',
  navigation: 'tabs menu navigation-menu pagination steps toc tree-view listbox',
  layout: 'drawer accordion collapsible popover hover-card floating-panel scroll-area splitter',
  content: 'avatar chips carousel marquee image-cropper qr-code table json-tree-view code-editor',
  tools: 'clipboard timer tour swap',
};

export const keywords: Record<string, string> = {
  // 입력과 선택
  button: '버튼 클릭 액션 저장 제출 cta 확인 취소',
  checkbox: '체크 박스 약관 동의 체크 표시 복수 선택 네모',
  switch: '켜고 끄기 온오프 토글 스위치',
  'radio-group': '라디오 버튼 단일 선택 동그라미 옵션',
  select: '드롭다운 셀렉트 목록 선택 펼침 메뉴',
  combobox: '자동완성 검색 드롭다운 입력 선택 서치',
  field: '인풋 텍스트 입력창 폼 인풋박스 한줄',
  fieldset: '폼 그룹 영역 묶음 입력 양식 테두리',
  editable: '인라인 편집 클릭 수정 텍스트 수정',
  'number-input': '숫자 입력 수량 카운터 스테퍼 플러스 마이너스 증감',
  'password-input': '비밀번호 패스워드 눈 아이콘 숨김 보기 마스킹',
  'pin-input': '핀번호 otp 인증번호 보안 코드 4자리 6자리 숫자칸',
  'tags-input': '태그 해시태그 키워드 엔터 추가 칩 입력',
  slider: '슬라이더 막대 조절 볼륨 범위 드래그 게이지',
  'angle-slider': '각도 회전 다이얼 노브 원형 조절',
  'rating-group': '평점 별 별점 리뷰 점수 하트',
  'color-picker': '컬러 피커 색상 선택 스포이드 팔레트 hex',
  'date-input': '날짜 입력 생년월일 연월일 키보드 입력',
  'date-picker': '달력 날짜 선택 캘린더 기간 예약',
  'signature-pad': '전자 서명 사인 패드 손글씨 그리기 캔버스',
  'file-upload': '파일 업로드 첨부 드래그 앤 드롭 사진 올리기',
  toggle: '토글 버튼 누름 상태 굵게 좋아요 아이콘 버튼',
  'toggle-group': '토글 그룹 정렬 버튼 묶음 다중 선택 아이콘',
  'segment-group': '세그먼트 컨트롤 탭 버튼 보기 전환 필터 알약',
  // 알림과 피드백
  toast: '잠깐 뜨는 알림 메시지 스낵바 토스트 팝업',
  dialog: '모달 팝업 확인 창 경고창 알림창 다이얼로그',
  tooltip: '툴팁 말풍선 호버 힌트 도움말 설명 풍선',
  callout: '콜아웃 배너 안내 박스 경고 메시지 인라인 알림',
  'progress-linear': '진행 바 프로그레스 막대 로딩 퍼센트 게이지',
  'progress-circular': '원형 진행 스피너 도넛 로딩 퍼센트',
  skeleton: '회색 박스 스켈레톤 로딩 자리 표시 쉬머',
  // 탐색
  tabs: '탭 메뉴 화면 전환 밑줄 카테고리 상단 탭',
  menu: '컨텍스트 메뉴 더보기 점 세개 드롭다운 옵션',
  'navigation-menu': '상단 내비게이션 헤더 메뉴 메가 메뉴 gnb',
  pagination: '페이지네이션 페이지 번호 이전 다음 목록 이동',
  steps: '단계 스텝퍼 진행 순서 위저드 체크아웃 가입 절차',
  toc: '목차 테이블 오브 콘텐츠 섹션 이동 아웃라인',
  'tree-view': '트리 폴더 파일 계층 구조 탐색기 아코디언 목록',
  listbox: '리스트박스 목록 선택 다중 리스트 펼쳐진 선택창',
  // 레이아웃
  drawer: '바텀 시트 아래에서 올라오는 창 사이드바 패널 드로어',
  accordion: '아코디언 접기 펼치기 자주 묻는 질문 faq',
  collapsible: '접기 펼치기 더보기 토글 영역 상세 내용',
  popover: '팝오버 말풍선 팝업 작은 창 버튼 메뉴',
  'hover-card': '호버 카드 미리보기 프로필 팝업 마우스 오버',
  'floating-panel': '플로팅 패널 떠 있는 창 드래그 크기 조절 창',
  'scroll-area': '스크롤 영역 커스텀 스크롤바 내부 스크롤',
  splitter: '스플리터 화면 분할 리사이즈 패널 경계선 드래그',
  // 콘텐츠
  avatar: '아바타 프로필 사진 이니셜 원형 얼굴',
  chips: '배지 뱃지 badge 칩 상태 라벨 태그 pill',
  carousel: '캐러셀 슬라이드 배너 사진 넘기기 이미지 슬라이더',
  marquee: '마키 흘러가는 텍스트 무한 스크롤 티커 배너',
  'image-cropper': '이미지 자르기 크롭 사진 편집 비율 조절',
  'qr-code': '큐알 qr 코드 바코드 스캔 공유 링크',
  table: '테이블 표 데이터 그리드 행 열 리스트',
  'json-tree-view': '제이슨 json 데이터 트리 객체 뷰어 디버그',
  'code-editor': '코드 에디터 소스 코드 블록 구문 강조',
  // 기타 도구
  clipboard: '클립보드 복사 링크 복사 복붙 버튼',
  timer: '타이머 카운트다운 스톱워치 시계 시간 측정',
  tour: '투어 온보딩 가이드 스포트라이트 튜토리얼 안내',
  swap: '스왑 아이콘 전환 교체 페이드 전환',
};

const featured = 'button checkbox switch toast dialog tabs slider rating-group'.split(' ');
const entries = [...catalogData, ...projectData];

export const dictionary = [
  ...new Set([...featured, ...Object.values(categories).flatMap((group) => group.split(' '))]),
].map((id) => {
  const entry = entries.find((item) => item.id === id);
  if (!entry) throw new Error('누락된 컴포넌트 ' + id);
  return entry;
});

type SourceEntry = (typeof dictionary)[number];
type Example = Omit<SourceEntry['examples'][number], 'title' | 'description'> & {
  title: string;
  description: string;
};
export type Entry = Omit<SourceEntry, 'title' | 'description' | 'examples'> & {
  title: string;
  description: string;
  examples: readonly [Example, ...Example[]];
};

export const loadCatalog = cache(async (locale: Locale): Promise<readonly Entry[]> => {
  const labels = locale === 'ko' ? undefined : await loadComponentLabels(locale);
  const titles =
    locale === 'zh'
      ? (await import('../../../../messages/examples/titles.zh.json')).default
      : undefined;
  const notes: Record<string, Record<string, string>> | undefined =
    locale === 'en'
      ? undefined
      : (await import(`../../../../messages/examples/${locale}.json`)).default;
  return dictionary.map((entry): Entry => {
    const [first, ...rest] = entry.examples;
    const example = (item: Example): Example => ({
      ...item,
      description: item === first ? (notes?.[entry.id]?.[item.id] ?? item.description) : '',
      title:
        locale === 'ko'
          ? item.title
          : (titles?.[item.id] ??
            item.id.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase())),
    });
    return { ...entry, ...labels?.[entry.id], examples: [example(first), ...rest.map(example)] };
  });
});

export const normalize = (text: string) => text.toLowerCase().replace(/[\s_-]/g, '');

export const matches = (entry: Entry, query: string) =>
  [
    entry.title,
    entry.english,
    entry.id,
    entry.description,
    keywords[entry.id] ?? '',
    ...entry.examples.map((item) => item.title),
  ].some((value) => normalize(value).includes(normalize(query)));
