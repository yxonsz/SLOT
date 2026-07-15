/* ============================================
   DATA — 공용 상수 & 목(mock) 데이터
   ============================================ */

// 페르소나 테마 매핑
const PERSONA_META = {
  empathetic: { label: "공감형 이웃", bg: "#F6D9CF", ink: "#9C4A36", iconName: "heart" },
  practical: { label: "실용형 이웃", bg: "#F0DBA0", ink: "#8A6A1E", iconName: "lightbulb" },
  shared: { label: "경험공유형 이웃", bg: "#CFE0EC", ink: "#2C5170", iconName: "message-circle" }
};

// 우편함에 방금 도착한 편지들 (몰입형 팝업용)
const INCOMING_LETTERS = [
  { id: "l1", nickname: "망원동 인절미", persona: "empathetic", tilt: -4, text: "우와, 덤 문화를 겪었구나! 네 편지를 읽으니 무심코 지나던 시장이 새삼 특별하게 느껴져. 우리 동네 온 걸 진심으로 환영해!" },
  { id: "l2", nickname: "망원동 라이더37", persona: "practical", tilt: 3, text: "귤 보관하실 때는 서로 안 닿게 띄워놔야 안 썩어요. 다음번엔 분식집 가서 순대 시킬 때 '간 많이 주세요'도 도전해 보세요!" },
  { id: "l3", nickname: "망원동 보리차", persona: "shared", tilt: -2, text: "덤 받을 때 그 기분 최고지! 나도 처음 이 동네 왔을 때 너무 낯설었는데, 그 시장 아주머니 덕분에 마음을 많이 열었어." },
  { id: "l4", nickname: "연남동 노을", persona: "empathetic", tilt: 5, text: "나 원래 눈물 잘 안 흘리는데, 귤 두 개 얘기 읽으면서 괜히 마음이 몽글몽글해졌어. 좋은 순간들 더 많이 쌓이길!" },
  { id: "l5", nickname: "망원동 두런두런", persona: "shared", tilt: -3, text: "나도 이 동네 온 지 12년째인데, 시장 골목 안쪽 반찬가게 사장님도 정 많으셔. 한번 들러봐, 또 몽글몽글해질 거야." }
];

// 보관함(빨랫줄)에 걸린 지난 편지들
const ARCHIVE_LETTERS = [
  { id: "a1", nickname: "망원동 참기름", persona: "practical", text: "찜질방 양머리 처음 보면 다들 웃더라! 땀 빼고 나와서 식혜 한 잔 마셔봐, 그게 한국 찜질방의 국룰이야. 땀 쫙 빼고 시원한 음료 마실 때의 짜릿함을 꼭 느껴봤으면 좋겠어." },
  { id: "a2", nickname: "망원동 조약돌", persona: "shared", text: "배달앱으로 뭐든 시킬 수 있다는 거 알면 진짜 신세계일걸. 나도 처음엔 문 앞에 따끈한 음식이 도착하는 게 마술 같고 신기했어. 치킨 시킬 때 반반 무많이 잊지 마!" },
  { id: "a3", nickname: "망원동 은행잎", persona: "empathetic", text: "이 동네 처음 온 거 격하게 환영해! 낯선 것투성이겠지만, 편지 보낼 때마다 이렇게 답장해주는 숨은 다정한 이웃들이 많으니 절대 외로워하지 마. 늘 응원할게." },
  { id: "a4", nickname: "망원동 소나기", persona: "practical", text: "분리수거 요일이랑 방법 헷갈리면 동네 앱 알림 켜두면 엄청 편해. 나도 처음 이사 왔을 땐 매번 경비실 가서 물어보곤 했었어. 금방 익숙해질 테니 너무 걱정 마!" },
  { id: "a5", nickname: "합정동 메밀꽃", persona: "shared", text: "망원시장 중간쯤에 있는 칼국수 집 꼭 가봐! 가격도 진짜 착하고 국물이 엄청 깊어. 비 오는 날 거기 앉아서 한 그릇 비우고 나면 타국 생활 스트레스가 싹 풀릴 거야." },
  { id: "a6", nickname: "망원동 털보", persona: "empathetic", text: "지하철 탈 때 다들 스마트폰만 보고 있어서 차갑게 느껴질 수 있지만, 길 물어보면 다들 엄청 친절하게 가던 길 멈추고 알려줄 거야. 한국인들은 겉은 무심해도 속은 따뜻하단다." },
  { id: "a7", nickname: "성산동 가로등", persona: "practical", text: "따릉이 자전거 어플 꼭 깔아둬! 망원 한강공원 갈 때 그거 타고 바람 쐬면 교통비도 아끼고 기분 전환에 최고야. 1시간 끊어서 슬슬 달리다 오면 스트레스 다 날아가." },
  { id: "a8", nickname: "망원동 한강파", persona: "shared", text: "가을에 망원 한강공원 둔치에 돗자리 깔고 누워있으면 천국이 따로 없어. 가끔은 복잡한 생각 다 접어두고 강물 멍하니 바라보는 시간도 필요해. 언제 한번 공원에서 마주치자!" }
];

// 우편함 팝업 봉투 터짐 좌표 오프셋
const BURST_OFFSETS = [
  { dx: -115, dy: 300, rot: -14 },
  { dx: -55, dy: 320, rot: 8 },
  { dx: 0, dy: 330, rot: -2 },
  { dx: 55, dy: 320, rot: 10 },
  { dx: 115, dy: 300, rot: -12 }
];

// 편지 작성 시 AI 필터가 감지하는 체험용 금지어
const TOXIC_KEYWORDS = ["바보", "꺼져", "싫어", "stupid", "hate", "외노자", "돌아가"];
