// 이 파일만 고치면 객실, 예약 현황, 연락처가 바뀝니다.
const SITE = {
  address: "주소를 입력해 주세요",
  phone: "전화번호를 입력해 주세요",
  email: "이메일을 입력해 주세요",
  rooms: [
    { name: "소나무방", size: "10평", facilities: "침실 · 욕실 · 숲 전망", people: 2, photo: "images/room1.jpg" },
    { name: "자작나무방", size: "15평", facilities: "침실 · 거실 · 주방", people: 4, photo: "images/room2.jpg" },
    { name: "편백나무방", size: "18평", facilities: "편백 욕조 · 거실 · 주방", people: 4, photo: "images/room3.jpg" },
    { name: "단풍나무방", size: "25평", facilities: "침실 2 · 거실 · 테라스", people: 6, photo: "images/room4.jpg" }
  ],
  // 소식 (위의 3개가 메인에 표시됩니다). 아래는 예시입니다.
  news: [
    { title: "[예시] 겨울 숲 산책 프로그램", date: "2026-12-20" },
    { title: "[예시] 연박 할인 안내", date: "2026-12-10" },
    { title: "[예시] 홈페이지 오픈", date: "2026-12-01" }
  ],
  // 예약된 날짜 (from: 입실일, to: 퇴실일). 아래 한 줄은 예시이니 바꿔 주세요.
  bookings: [
    { room: "소나무방", from: "2027-01-10", to: "2027-01-12" }
  ]
};
