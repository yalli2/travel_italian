window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 14. 돈과 은행 ───────── */
window.VAMOS.chapters.push({
  id: "money", part: "practical", no: 14, emoji: "💶",
  ko: "돈과 은행", es: "Soldi e banca", en: "Money & Banking",
  scene: "로마 여행 셋째 날, 지갑에 현금이 거의 남지 않았어요. 트라토리아에서 계산을 마친 뒤 테르미니역 근처 ATM과 환전소에서 돈 문제를 해결해 보세요.",
  goals: ["카드·현금 결제 가능 여부를 묻고 계산서를 요청할 수 있다", "환전하면서 환율과 수수료를 물어볼 수 있다", "ATM이 카드를 돌려주지 않을 때 상황을 설명할 수 있다"],
  phrases: [
    {es: "Accettate la carta di credito?", ko: "신용카드 받나요?", pr: "아체따떼 라 까르따 디 끄레디또", mk: "qa", ans: {es: "Sì, anche contactless.", ko: "네, 비접촉 결제도 돼요."}},
    {es: "Il conto, per favore.", ko: "계산서 주세요.", pr: "일 꼰또, 뻬르 파보레", mk: "short"},
    {es: "Dov'è un bancomat qui vicino?", ko: "이 근처에 ATM이 어디 있나요?", pr: "도베 운 반꼬맛 뀌 비치노"},
    {es: "Vorrei cambiare dei soldi.", ko: "환전하고 싶어요.", pr: "보레이 깜비아레 데이 솔디"},
    {es: "Qual è il tasso di cambio oggi?", ko: "오늘 환율이 얼마예요?", pr: "꽐레 일 따쏘 디 깜비오 오지", mk: "qa", ans: {es: "Un euro vale circa millequattrocento won.", ko: "1유로에 약 1,400원이에요."}},
    {es: "Quanto è la commissione?", ko: "수수료가 얼마예요?", pr: "꽌또 에 라 꼼미씨오네"},
    {es: "Posso pagare in contanti?", ko: "현금으로 내도 되나요?", pr: "뽀쏘 빠가레 인 꼰딴띠"},
    {es: "Mi dà lo scontrino?", ko: "영수증 주시겠어요?", pr: "미 다 로 스꼰뜨리노", mk: "short"},
    {es: "Il bancomat ha trattenuto la mia carta.", ko: "ATM이 제 카드를 먹어 버렸어요.", pr: "일 반꼬맛 아 뜨라떼누또 라 미아 까르따"},
    {es: "Cambio valuta", ko: "환전 (간판)", pr: "깜비오 발루따", mk: "look"},
    {es: "Digitare il PIN", ko: "비밀번호를 입력하세요 (ATM 화면)", pr: "디지따레 일 삔", mk: "look"},
    {es: "Paga con la carta o in contanti?", ko: "카드로 하세요, 현금으로 하세요?", pr: "빠가 꼰 라 까르따 오 인 꼰딴띠", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "'현금으로'는 in contanti, '카드로'는 con la carta예요. 전치사가 서로 다르니 덩어리째 외워 두세요. 이탈리아 사람들은 ATM을 흔히 bancomat라고 부르는데, 같은 말로 직불카드를 가리키기도 해요."},
    {mk: "culture", ko: "이탈리아는 가게·식당이 소액이라도 카드 결제를 받도록 법으로 정해 두었지만, 작은 바나 시장 노점에서는 여전히 현금을 반기는 곳이 많아요. 팁은 의무가 아니고, 커피값 잔돈을 조금 두고 오는 정도면 충분해요."},
    {mk: "lang", ko: "ATM이나 카드 단말기가 '원화로 결제할까요?'라고 물으면(DCC) 환율이 불리한 경우가 많아요. 현지 통화인 euro로 결제를 고르는 편이 보통 유리합니다."}
  ],
  vocab: [
    {es: "i soldi", ko: "돈"}, {es: "i contanti", ko: "현금"}, {es: "la carta di credito", ko: "신용카드"},
    {es: "la banconota", ko: "지폐"}, {es: "la moneta", ko: "동전"}, {es: "il resto", ko: "거스름돈"},
    {es: "la commissione", ko: "수수료"}, {es: "il bancomat", ko: "현금인출기 / 직불카드"}, {es: "lo scontrino", ko: "영수증"},
    {es: "il conto", ko: "계산서 / 계좌"}, {es: "la banca", ko: "은행"}, {es: "la mancia", ko: "팁"}
  ],
  quiz: [
    {q: "'계산서 주세요'를 이탈리아어로?", opts: ["Il menù, per favore.", "Il conto, per favore.", "Il resto, per favore.", "La carta, per favore."], a: 1, ex: "il conto = 계산서. il menù는 메뉴판, il resto는 거스름돈이에요."},
    {q: "'Accettate la carta di credito?'의 뜻은?", opts: ["신용카드 받나요?", "신용카드를 잃어버렸어요.", "카드 비밀번호가 뭐예요?", "카드를 새로 만들고 싶어요."], a: 0, ex: "accettare = 받아들이다."},
    {q: "'현금으로 낼게요'에 맞는 표현은?", opts: ["Pago con contanti.", "Pago di contanti.", "Pago a contanti.", "Pago in contanti."], a: 3, ex: "현금은 in contanti, 카드는 con la carta."},
    {q: "ATM 화면의 'Digitare il PIN'은 무슨 뜻일까요?", opts: ["카드를 빼세요", "금액을 선택하세요", "비밀번호를 입력하세요", "영수증을 받으세요"], a: 2, ex: "digitare = (키를 눌러) 입력하다."},
    {q: "이탈리아에서 현금인출기를 흔히 부르는 말은?", opts: ["la cassa", "il bancomat", "la cassaforte", "lo scontrino"], a: 1, ex: "il bancomat. la cassa는 계산대, la cassaforte는 금고예요."}
  ],
  poll: {q: "해외여행에서 주로 어떻게 결제하나요?", opts: ["💳 신용카드", "📱 모바일 페이", "💶 현지 현금", "🏧 트래블 체크카드", "🤝 그때그때 섞어서"]},
  write: {prompt: "가게나 환전소에서 쓸 '~해도 될까요?' 문장을 만들어 보세요.", pattern: "Posso ___?", hint: "pagare con la carta / cambiare dollari / prelevare soldi 등을 넣어 보세요.", example: "Posso pagare con la carta?"},
  dialog: { title: "테르미니역 환전소에서", lines: [
    {who: "npc", es: "Buongiorno, mi dica.", ko: "안녕하세요, 말씀하세요."},
    {who: "me", opts: [
      {es: "Vorrei una pizza margherita.", ko: "마르게리타 피자 하나 주세요.", ok: false, why: "여기는 피체리아가 아니라 환전소예요."},
      {es: "Vorrei cambiare dei dollari in euro.", ko: "달러를 유로로 바꾸고 싶어요.", ok: true},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "계산서는 식사를 마친 뒤 식당에서 요청하는 말이에요."}
    ]},
    {who: "npc", es: "Certo. Quanto vuole cambiare?", ko: "물론이죠. 얼마나 바꾸실 건가요?"},
    {who: "me", opts: [
      {es: "Duecento dollari. Quanto è la commissione?", ko: "200달러요. 수수료가 얼마예요?", ok: true},
      {es: "Sono le due.", ko: "두 시예요.", ok: false, why: "시간이 아니라 금액을 묻고 있어요."}
    ]},
    {who: "npc", es: "La commissione è del tre per cento. Mi serve il passaporto, per favore.", ko: "수수료는 3%예요. 여권이 필요합니다."},
    {who: "me", opts: [
      {es: "No, grazie.", ko: "아니요, 괜찮아요.", ok: false, why: "환전하려면 여권을 보여 줘야 해요."},
      {es: "Mi dispiace, non ho fame.", ko: "죄송해요, 배가 안 고파요.", ok: false, why: "대화와 상관없는 말이에요."},
      {es: "Ecco a Lei.", ko: "여기 있습니다.", ok: true}
    ]},
    {who: "npc", es: "Perfetto. Ecco i Suoi euro e la ricevuta.", ko: "좋습니다. 여기 유로와 영수증이요."},
    {who: "me", opts: [
      {es: "Accettate la carta?", ko: "카드 받나요?", ok: false, why: "환전은 이미 끝났어요. 감사 인사로 마무리해요."},
      {es: "Grazie mille. Arrivederci!", ko: "정말 감사합니다. 안녕히 계세요!", ok: true}
    ]}
  ]}
});

/* ───────── 15. 비즈니스 ───────── */
window.VAMOS.chapters.push({
  id: "business", part: "practical", no: 15, emoji: "💼",
  ko: "비즈니스", es: "Affari", en: "Business",
  scene: "밀라노 출장 첫날, 거래처 사무실 안내 데스크에 도착했어요. 약속을 확인하고 담당자와 격식 있게 인사하며 명함을 주고받아 보세요.",
  goals: ["회의 약속이 있음을 알리고 담당자를 찾을 수 있다", "자기소개와 명함 교환을 격식 있게 할 수 있다", "Lei(존칭)와 dottore·dottoressa 같은 호칭을 상황에 맞게 쓸 수 있다"],
  phrases: [
    {es: "Ho un appuntamento con la dottoressa Bianchi.", ko: "비앙키 박사님(님)과 약속이 있습니다.", pr: "오 우나뿐따멘또 꼰 라 도또레싸 비앙끼"},
    {es: "Sono qui per lavoro.", ko: "출장으로 왔습니다.", pr: "소노 뀌 뻬르 라보로", mk: "short"},
    {es: "Ecco il mio biglietto da visita.", ko: "제 명함입니다.", pr: "에꼬 일 미오 빌리에또 다 비지따"},
    {es: "Mi lascia il Suo biglietto da visita?", ko: "명함 한 장 주시겠어요?", pr: "미 라샤 일 수오 빌리에또 다 비지따"},
    {es: "Piacere di conoscerLa.", ko: "만나 뵙게 되어 반갑습니다.", pr: "삐아체레 디 꼬노셰를라"},
    {es: "Ha un appuntamento?", ko: "약속이 있으신가요?", pr: "아 우나뿐따멘또", mk: "qa", ans: {es: "Sì, alle dieci con l'ingegner Rossi.", ko: "네, 10시에 로시 엔지니어님과요."}},
    {es: "Lavoro per un'azienda coreana.", ko: "한국 회사에서 일합니다.", pr: "라보로 뻬르 우나지엔다 꼬레아나"},
    {es: "Qual è la password del Wi-Fi?", ko: "와이파이 비밀번호가 뭔가요?", pr: "꽐레 라 빠스워드 델 와이파이"},
    {es: "Le mando la proposta per e-mail.", ko: "제안서를 이메일로 보내드리겠습니다.", pr: "레 만도 라 쁘로뽀스따 뻬르 이메일"},
    {es: "Sala riunioni", ko: "회의실 (표지판)", pr: "살라 리우니오니", mk: "look"},
    {es: "Si accomodi, prego.", ko: "앉으세요(들어오세요), 어서요.", pr: "시 아꼼모디, 쁘레고", mk: "listen"},
    {es: "Possiamo fissare un'altra riunione?", ko: "다른 회의 일정을 잡을 수 있을까요?", pr: "뽀씨아모 피싸레 우날뜨라 리우니오네"}
  ],
  tips: [
    {mk: "lang", ko: "격식 있는 '당신'은 Lei예요. 동사는 3인칭 단수 형태를 쓰고, 글로 쓸 때는 Lei·Suo·La처럼 대문자로 시작해 존중을 표시하기도 해요. 처음 만난 비즈니스 상대에게 tu로 말하는 건 상대가 먼저 제안할 때까지 미뤄 두세요."},
    {mk: "culture", ko: "이탈리아에서는 대학 졸업자를 dottore·dottoressa라고 부르는 일이 흔하고, ingegnere(엔지니어), avvocato(변호사) 같은 직함도 이름 앞에 붙여요. 첫 인사는 눈을 맞추며 악수하는 것이 기본입니다."},
    {mk: "culture", ko: "8월, 특히 15일 성모승천 대축일(Ferragosto) 전후로는 휴가를 떠나 문을 닫는 회사가 많아요. 출장 일정은 8월을 피해 잡는 것이 안전합니다."}
  ],
  vocab: [
    {es: "la riunione", ko: "회의"}, {es: "l'appuntamento (m)", ko: "약속"}, {es: "il biglietto da visita", ko: "명함"},
    {es: "l'azienda (f)", ko: "회사"}, {es: "il collega / la collega", ko: "동료"}, {es: "il contratto", ko: "계약(서)"},
    {es: "la proposta", ko: "제안(서)"}, {es: "l'ufficio (m)", ko: "사무실"}, {es: "il cliente", ko: "고객, 거래처"},
    {es: "la fiera", ko: "박람회"}, {es: "il direttore / la direttrice", ko: "책임자, 국장"}, {es: "la sala riunioni", ko: "회의실"}
  ],
  quiz: [
    {q: "처음 만난 거래처 담당자에게 알맞은 인사는?", opts: ["Ciao, come stai?", "Piacere di conoscerLa.", "Ehi, tutto bene?", "Ci vediamo!"], a: 1, ex: "격식 있는 자리에서는 Lei 형태(conoscerLa)를 써요."},
    {q: "'명함'은 이탈리아어로?", opts: ["la carta d'identità", "il biglietto del treno", "il biglietto da visita", "la cartolina"], a: 2, ex: "il biglietto da visita. biglietto는 표·쪽지 등 여러 뜻이 있어요."},
    {q: "'Sono qui per lavoro.'의 뜻은?", opts: ["출장(업무)으로 왔어요.", "일자리를 찾고 있어요.", "여기서 일해요.", "일이 끝났어요."], a: 0, ex: "per lavoro = 일 때문에, 업무로."},
    {q: "대학 졸업자인 여성 담당자를 부를 때 자주 쓰는 호칭은?", opts: ["signorina", "ragazza", "maestra", "dottoressa"], a: 3, ex: "이탈리아에서는 대졸자에게 dottore·dottoressa라는 호칭을 흔히 써요."},
    {q: "안내 직원이 'Si accomodi.'라고 하면?", opts: ["나가 주세요", "앉으세요 / 들어오세요", "기다리지 마세요", "서명하세요"], a: 1, ex: "accomodarsi = 편히 앉다, 자리 잡다."}
  ],
  poll: {q: "해외 출장에서 가장 긴장되는 순간은?", opts: ["🤝 첫인사·명함 교환", "🗣️ 프레젠테이션", "🍝 비즈니스 식사", "📞 전화·화상 회의", "✈️ 이동과 일정 관리"]},
  write: {prompt: "안내 데스크에서 약속을 알리는 문장을 만들어 보세요.", pattern: "Ho un appuntamento con ___ alle ___.", hint: "il signor Rossi / la dottoressa Bianchi + 시간(dieci, undici…)", example: "Ho un appuntamento con il signor Rossi alle undici."},
  dialog: { title: "밀라노 거래처 안내 데스크에서", lines: [
    {who: "npc", es: "Buongiorno. Posso aiutarLa?", ko: "안녕하세요. 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Ciao! Come va?", ko: "안녕! 잘 지내?", ok: false, why: "처음 보는 안내 직원에게 ciao는 너무 친근해요. buongiorno로 격식 있게 시작해요."},
      {es: "Buongiorno. Ho un appuntamento con la dottoressa Bianchi alle dieci.", ko: "안녕하세요. 10시에 비앙키 님과 약속이 있습니다.", ok: true},
      {es: "Vorrei una camera doppia.", ko: "더블룸 하나 원해요.", ok: false, why: "호텔이 아니라 회사 안내 데스크예요."}
    ]},
    {who: "npc", es: "Certo. Il Suo nome, prego?", ko: "알겠습니다. 성함이 어떻게 되시죠?"},
    {who: "me", opts: [
      {es: "Ho trentacinque anni.", ko: "서른다섯 살이에요.", ok: false, why: "이름을 물었는데 나이로 답했어요."},
      {es: "Sono Kim Minjun, della ditta Hanbit di Seul.", ko: "서울 한빛사의 김민준입니다.", ok: true}
    ]},
    {who: "npc", es: "Grazie, signor Kim. Si accomodi, la dottoressa arriva subito.", ko: "감사합니다, 김 선생님. 앉아 계세요, 곧 오십니다."},
    {who: "npc", es: "Buongiorno, signor Kim! Piacere di conoscerLa.", ko: "안녕하세요, 김 선생님! 만나서 반갑습니다."},
    {who: "me", opts: [
      {es: "Arrivederci!", ko: "안녕히 계세요!", ok: false, why: "막 만났는데 작별 인사를 했어요."},
      {es: "Non capisco il menù.", ko: "메뉴를 이해 못 하겠어요.", ok: false, why: "식당이 아니라 회의 자리예요."},
      {es: "Il piacere è mio. Ecco il mio biglietto da visita.", ko: "제가 더 반갑습니다. 제 명함입니다.", ok: true}
    ]},
    {who: "npc", es: "Grazie. Ha fatto buon viaggio?", ko: "감사합니다. 오시는 길은 편하셨어요?"},
    {who: "me", opts: [
      {es: "Sì, grazie. Il volo è andato benissimo.", ko: "네, 감사합니다. 비행이 아주 순조로웠어요.", ok: true},
      {es: "No, non ho fame.", ko: "아니요, 배 안 고파요.", ok: false, why: "여행이 어땠는지 물었어요."}
    ]},
    {who: "npc", es: "Bene! Allora, andiamo in sala riunioni.", ko: "잘됐네요! 그럼 회의실로 가시죠."}
  ]}
});

/* ───────── 16. 관광 ───────── */
window.VAMOS.chapters.push({
  id: "sightseeing", part: "practical", no: 16, emoji: "🏛️",
  ko: "관광", es: "Turismo", en: "Sightseeing",
  scene: "피렌체 관광 안내소에 들렀다가 우피치 미술관 매표소로 가요. 운영 시간·입장료·할인·가이드 투어 정보를 이탈리아어로 알아내세요.",
  goals: ["관광 안내소에서 지도와 추천 장소를 물어볼 수 있다", "운영 시간·입장료·할인 여부를 확인할 수 있다", "가이드 투어와 사진 촬영 규칙을 물어볼 수 있다"],
  phrases: [
    {es: "Dov'è l'ufficio informazioni turistiche?", ko: "관광 안내소가 어디예요?", pr: "도베 루피초 인포르마치오니 뚜리스띠께"},
    {es: "A che ora apre il museo?", ko: "미술관은 몇 시에 열어요?", pr: "아 께 오라 아쁘레 일 무제오", mk: "qa", ans: {es: "Apre alle otto e mezza e chiude alle sette.", ko: "8시 반에 열고 7시에 닫아요."}},
    {es: "Quanto costa il biglietto?", ko: "입장권이 얼마예요?", pr: "꽌또 꼬스따 일 빌리에또", mk: "short"},
    {es: "C'è uno sconto per studenti?", ko: "학생 할인 있나요?", pr: "체 우노 스꼰또 뻬르 스뚜덴띠", mk: "qa", ans: {es: "Sì, con la tessera universitaria.", ko: "네, 대학 학생증이 있으면요."}},
    {es: "Vorrei una visita guidata in inglese.", ko: "영어 가이드 투어를 원해요.", pr: "보레이 우나 비지따 귀다따 인 잉글레제"},
    {es: "Si possono fare foto?", ko: "사진 찍어도 되나요?", pr: "시 뽀쏘노 파레 포또"},
    {es: "Mi dà una mappa della città?", ko: "시내 지도 한 장 주시겠어요?", pr: "미 다 우나 맙빠 델라 치따"},
    {es: "Che cosa mi consiglia di vedere?", ko: "무엇을 보면 좋을까요? (추천해 주세요)", pr: "께 꼬자 미 꼰실리아 디 베데레"},
    {es: "Che bello!", ko: "정말 아름다워요!", pr: "께 벨로", mk: "short"},
    {es: "Ingresso / Uscita", ko: "입구 / 출구 (표지판)", pr: "인그레쏘 / 우쉬따", mk: "look"},
    {es: "Vietato usare il flash", ko: "플래시 사용 금지 (표지판)", pr: "비에따또 우자레 일 플래시", mk: "look"},
    {es: "La prenotazione è obbligatoria.", ko: "예약이 필수입니다.", pr: "라 쁘레노따치오네 에 오블리가또리아", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아 국립 박물관·미술관은 매달 첫째 일요일에 무료로 개방하는 'Domenica al museo' 제도가 있어요. 대신 줄이 아주 길어지니 일찍 가세요. 우피치, 밀라노의 「최후의 만찬」처럼 인기 있는 곳은 미리 온라인 예약을 해 두는 것이 거의 필수예요."},
    {mk: "culture", ko: "성당에 들어갈 때는 어깨와 무릎을 가리는 옷차림이 기본이에요. 바티칸의 성 베드로 대성당 등에서는 민소매·짧은 반바지 차림이면 입장을 거절당할 수 있으니 얇은 스카프를 챙기세요."},
    {mk: "lang", ko: "'Si può…? / Si possono…?'는 '(일반적으로) ~해도 되나요?'라는 규칙 질문이에요. Si può entrare?(들어가도 돼요?) Si possono fare foto?(사진 찍어도 돼요?)처럼 뒤의 명사가 복수면 possono를 써요."}
  ],
  vocab: [
    {es: "il museo", ko: "박물관, 미술관"}, {es: "la chiesa", ko: "교회, 성당"}, {es: "il duomo", ko: "(도시의) 대성당"},
    {es: "il biglietto intero", ko: "일반(성인) 입장권"}, {es: "il biglietto ridotto", ko: "할인 입장권"}, {es: "la visita guidata", ko: "가이드 투어"},
    {es: "l'orario (m)", ko: "운영 시간, 시간표"}, {es: "la mostra", ko: "전시회"}, {es: "il quadro", ko: "그림"},
    {es: "la piazza", ko: "광장"}, {es: "il palazzo", ko: "궁전, 큰 건물"}, {es: "le rovine", ko: "유적, 폐허"}
  ],
  quiz: [
    {q: "'몇 시에 열어요?'를 이탈리아어로?", opts: ["A che ora chiude?", "Quanto costa?", "A che ora apre?", "Dov'è l'uscita?"], a: 2, ex: "aprire = 열다, chiudere = 닫다."},
    {q: "'biglietto ridotto'는?", opts: ["할인 입장권", "왕복 승차권", "분실된 표", "어린이 메뉴"], a: 0, ex: "ridotto = 줄어든 → 할인 요금. 일반 요금은 intero."},
    {q: "표지판 'Vietato usare il flash'의 뜻은?", opts: ["플래시를 켜세요", "사진 촬영 구역", "플래시 사용 금지", "출구 안내"], a: 2, ex: "vietato = 금지된."},
    {q: "성당에 들어갈 때 알맞은 옷차림은?", opts: ["민소매와 짧은 반바지", "어깨와 무릎을 가린 옷", "수영복", "상관없음"], a: 1, ex: "대부분의 성당은 어깨·무릎을 가리는 복장을 요구해요."},
    {q: "'Che cosa mi consiglia di vedere?'는 무엇을 묻나요?", opts: ["입장료", "화장실 위치", "운영 시간", "볼 만한 곳 추천"], a: 3, ex: "consigliare = 추천하다, 조언하다."}
  ],
  poll: {q: "이탈리아에서 가장 가 보고 싶은 명소는?", opts: ["🏟️ 로마 콜로세움", "🖼️ 피렌체 우피치 미술관", "🚤 베네치아 운하", "⛪ 밀라노 두오모", "🌋 폼페이 유적"]},
  write: {prompt: "매표소에서 쓸 질문을 만들어 보세요.", pattern: "C'è ___ per ___?", hint: "uno sconto / una visita guidata + studenti / bambini / anziani", example: "C'è uno sconto per bambini?"},
  dialog: { title: "우피치 미술관 매표소에서", lines: [
    {who: "npc", es: "Buongiorno! Prego.", ko: "안녕하세요! 말씀하세요."},
    {who: "me", opts: [
      {es: "Due biglietti, per favore. Quanto costano?", ko: "표 두 장 주세요. 얼마예요?", ok: true},
      {es: "Dov'è il binario tre?", ko: "3번 승강장이 어디예요?", ok: false, why: "기차역이 아니라 미술관 매표소예요."}
    ]},
    {who: "npc", es: "Il biglietto intero costa venti euro. Avete la prenotazione?", ko: "일반 입장권은 20유로예요. 예약하셨나요?"},
    {who: "me", opts: [
      {es: "Sì, una camera singola.", ko: "네, 싱글룸으로요.", ok: false, why: "호텔 방 예약 표현이에요."},
      {es: "Ho prenotato un tavolo per due.", ko: "2인 테이블을 예약했어요.", ok: false, why: "식당 예약 표현이에요."},
      {es: "No. C'è uno sconto per studenti?", ko: "아니요. 학생 할인 있나요?", ok: true}
    ]},
    {who: "npc", es: "Mi dispiace, è gratuito solo per i minori di diciotto anni.", ko: "죄송하지만, 무료 입장은 18세 미만만 가능해요."},
    {who: "me", opts: [
      {es: "Allora due interi. C'è una visita guidata?", ko: "그럼 일반 두 장이요. 가이드 투어 있나요?", ok: true},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "식당에서 쓰는 말이에요. 표를 사면서 투어를 물어보세요."},
      {es: "Ho diciotto fratelli.", ko: "형제가 열여덟 명이에요.", ok: false, why: "대화 흐름과 맞지 않아요."}
    ]},
    {who: "npc", es: "Sì, alle undici, in inglese e in italiano.", ko: "네, 11시에 영어와 이탈리아어로 있어요."},
    {who: "me", opts: [
      {es: "Non mi piace l'arte.", ko: "저는 미술을 싫어해요.", ok: false, why: "투어 정보를 물어 놓고 갑자기 어색한 말이에요."},
      {es: "Perfetto, la prendiamo. Si possono fare foto?", ko: "좋아요, 그걸로 할게요. 사진 찍어도 되나요?", ok: true}
    ]},
    {who: "npc", es: "Sì, ma senza flash. Buona visita!", ko: "네, 하지만 플래시는 안 돼요. 즐거운 관람 되세요!"}
  ]}
});

/* ───────── 17. 시니어·장애인 여행 ───────── */
window.VAMOS.chapters.push({
  id: "accessible", part: "practical", no: 17, emoji: "♿",
  ko: "시니어·장애인 여행", es: "Viaggio accessibile", en: "Senior & Disabled Travellers",
  scene: "휠체어를 쓰는 아버지와 함께 베네치아를 여행해요. 계단 다리가 많은 도시라 호텔과 수상버스(vaporetto)에서 접근성 시설을 미리 확인하고 필요한 도움을 정중하게 요청해 보세요.",
  goals: ["엘리베이터·경사로·장애인 화장실이 있는지 물어볼 수 있다", "동행인의 상황을 설명하고 도움을 정중하게 요청할 수 있다", "시니어·장애인 할인과 우선 좌석을 확인할 수 있다"],
  phrases: [
    {es: "C'è un ascensore?", ko: "엘리베이터가 있나요?", pr: "체 우나셴소레", mk: "short"},
    {es: "L'albergo è accessibile in sedia a rotelle?", ko: "호텔이 휠체어로 이용 가능한가요?", pr: "랄베르고 에 아체씨빌레 인 세디아 아 로뗄레", mk: "qa", ans: {es: "Sì, abbiamo una camera adattata al piano terra.", ko: "네, 1층에 장애인용 객실이 있어요."}},
    {es: "Mio padre usa la sedia a rotelle.", ko: "아버지가 휠체어를 쓰세요.", pr: "미오 빠드레 우자 라 세디아 아 로뗄레"},
    {es: "C'è un bagno per disabili?", ko: "장애인 화장실이 있나요?", pr: "체 운 반뇨 뻬르 디자빌리"},
    {es: "Ci sono gradini all'ingresso?", ko: "입구에 계단이 있나요?", pr: "치 소노 그라디니 알린그레쏘", mk: "qa", ans: {es: "Solo due, ma c'è una rampa a destra.", ko: "두 칸뿐이고, 오른쪽에 경사로가 있어요."}},
    {es: "Può parlare più lentamente, per favore?", ko: "조금 더 천천히 말씀해 주시겠어요?", pr: "뿌오 빠를라레 삐우 렌따멘떼, 뻬르 파보레"},
    {es: "Ho bisogno di aiuto.", ko: "도움이 필요해요.", pr: "오 비조뇨 디 아이우또", mk: "short"},
    {es: "Mi può aiutare a salire sul vaporetto?", ko: "수상버스에 타는 것 좀 도와주시겠어요?", pr: "미 뿌오 아이우따레 아 살리레 술 바뽀레또"},
    {es: "Ci sono sconti per anziani?", ko: "어르신 할인이 있나요?", pr: "치 소노 스꼰띠 뻬르 안치아니"},
    {es: "Posti riservati", ko: "우선 좌석 (표지판)", pr: "뽀스띠 리세르바띠", mk: "look"},
    {es: "Ingresso accessibile", ko: "휠체어 이용 가능 입구 (표지판)", pr: "인그레쏘 아체씨빌레", mk: "look"},
    {es: "Il percorso senza barriere è da questa parte.", ko: "무장애 동선은 이쪽이에요.", pr: "일 뻬르꼬르소 센차 바리에레 에 다 꿰스따 빠르떼", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "베네치아는 운하 위 다리 대부분에 계단이 있어 휠체어로 걸어서 다니기 어려워요. 대신 수상버스(vaporetto)는 대부분 휠체어 탑승이 가능하니, 시에서 제공하는 무장애 지도를 참고해 수상버스 위주로 동선을 짜 보세요."},
    {mk: "culture", ko: "이탈리아 철도역에는 장애인·거동이 불편한 승객을 돕는 'Sala Blu' 서비스가 있어요. 출발 전에 미리 신청하면 승하차를 도와줍니다."},
    {mk: "lang", ko: "'장애인'은 disabile, 좀 더 배려 있는 표현은 persona con disabilità예요. 휠체어는 la sedia a rotelle(바퀴 달린 의자), 경사로는 la rampa라고 해요."}
  ],
  vocab: [
    {es: "la sedia a rotelle", ko: "휠체어"}, {es: "l'ascensore (m)", ko: "엘리베이터"}, {es: "la rampa", ko: "경사로"},
    {es: "il gradino", ko: "계단 한 칸"}, {es: "le scale", ko: "계단"}, {es: "il bastone", ko: "지팡이"},
    {es: "l'anziano / l'anziana", ko: "어르신"}, {es: "il piano terra", ko: "1층 (지상층)"}, {es: "accessibile", ko: "접근 가능한"},
    {es: "l'apparecchio acustico (m)", ko: "보청기"}, {es: "il cane guida", ko: "안내견"}, {es: "il posto riservato", ko: "우선 좌석"}
  ],
  quiz: [
    {q: "'엘리베이터가 있나요?'를 이탈리아어로?", opts: ["C'è un ascensore?", "C'è una scala?", "C'è un bagno?", "C'è un'uscita?"], a: 0, ex: "l'ascensore = 엘리베이터."},
    {q: "'la sedia a rotelle'는?", opts: ["유모차", "의자 대여", "휠체어", "우선 좌석"], a: 2, ex: "rotelle = 작은 바퀴들 → 바퀴 달린 의자, 휠체어."},
    {q: "이탈리아 철도역에서 거동이 불편한 승객을 돕는 서비스 이름은?", opts: ["Sala Rossa", "Sala Blu", "Punto Verde", "Ufficio Oro"], a: 1, ex: "Sala Blu에 미리 신청하면 승하차를 도와줘요."},
    {q: "'Ci sono gradini all'ingresso?'는 무엇을 묻나요?", opts: ["입구 위치", "입장료", "엘리베이터 층수", "입구에 계단이 있는지"], a: 3, ex: "il gradino = 계단 한 칸."},
    {q: "'Ho bisogno di aiuto.'의 뜻은?", opts: ["도움이 필요해요.", "도와 드릴까요?", "도움은 괜찮아요.", "도와줘서 고마워요."], a: 0, ex: "avere bisogno di ~ = ~이 필요하다."}
  ],
  poll: {q: "부모님과 해외여행을 간다면 가장 신경 쓰이는 점은?", opts: ["🚶 걷는 거리와 계단", "🚻 화장실", "🍽️ 입에 맞는 음식", "🏨 숙소 편의 시설", "💊 건강과 약"]},
  write: {prompt: "숙소나 관광지에 접근성 시설을 묻는 문장을 만들어 보세요.", pattern: "C'è ___ per disabili?", hint: "un bagno / un ascensore / un ingresso / un posto", example: "C'è un ingresso per disabili?"},
  dialog: { title: "호텔 프런트에서 접근성 확인하기", lines: [
    {who: "npc", es: "Buonasera, benvenuti all'Hotel Laguna.", ko: "안녕하세요, 라구나 호텔에 오신 것을 환영합니다."},
    {who: "me", opts: [
      {es: "Buonasera. Ho una prenotazione. Mio padre usa la sedia a rotelle.", ko: "안녕하세요. 예약했어요. 아버지가 휠체어를 쓰세요.", ok: true},
      {es: "Buonanotte!", ko: "잘 자요!", ok: false, why: "buonanotte는 헤어지거나 잠자리에 들 때 쓰는 인사예요."},
      {es: "Un caffè, per favore.", ko: "커피 한 잔 주세요.", ok: false, why: "체크인을 하러 왔으니 예약과 필요한 사항을 말해요."}
    ]},
    {who: "npc", es: "Nessun problema. La camera è al primo piano.", ko: "문제없습니다. 객실은 2층(이탈리아식 1층)에 있어요."},
    {who: "me", opts: [
      {es: "Mi piace il primo piatto.", ko: "저는 첫 번째 요리가 좋아요.", ok: false, why: "primo piano(층)와 primo piatto(첫 요리)를 헷갈렸어요."},
      {es: "C'è un ascensore abbastanza grande per la sedia?", ko: "휠체어가 들어갈 만큼 큰 엘리베이터가 있나요?", ok: true}
    ]},
    {who: "npc", es: "Sì, certo. E il bagno della camera ha la doccia senza gradino.", ko: "네, 물론이죠. 객실 욕실에는 턱 없는 샤워 공간이 있어요."},
    {who: "me", opts: [
      {es: "Non ho bisogno della doccia.", ko: "샤워는 필요 없어요.", ok: false, why: "상대가 좋은 정보를 주었으니 고마움을 표현해요."},
      {es: "Ho perso il passaporto.", ko: "여권을 잃어버렸어요.", ok: false, why: "대화와 상관없는 말이에요."},
      {es: "Perfetto, grazie. Mi può aiutare con le valigie?", ko: "완벽해요, 감사합니다. 짐 좀 도와주시겠어요?", ok: true}
    ]},
    {who: "npc", es: "Volentieri! E per domani, la fermata del vaporetto qui davanti è accessibile.", ko: "기꺼이요! 그리고 내일은 바로 앞 수상버스 정류장이 휠체어로 이용 가능해요."},
    {who: "me", opts: [
      {es: "Che bella notizia! Grazie mille.", ko: "정말 좋은 소식이네요! 정말 감사합니다.", ok: true},
      {es: "Quanto costa la pizza?", ko: "피자는 얼마예요?", ok: false, why: "정보에 감사하며 마무리하는 자리예요."}
    ]}
  ]}
});

/* ───────── 18. 아이와 함께 여행 ───────── */
window.VAMOS.chapters.push({
  id: "children", part: "practical", no: 18, emoji: "🧸",
  ko: "아이와 함께 여행", es: "Viaggiare con i bambini", en: "Travel with Children",
  scene: "다섯 살 딸과 함께 나폴리로 가족 여행 중이에요. 피체리아·호텔·공원에서 아이에게 필요한 것들을 이탈리아어로 요청해 보세요.",
  goals: ["유아용 의자·어린이 메뉴·아기 침대를 요청할 수 있다", "아이의 나이와 필요한 것을 설명할 수 있다", "아이를 잃어버렸을 때 도움을 요청할 수 있다"],
  phrases: [
    {es: "Avete un seggiolone?", ko: "유아용 의자 있나요?", pr: "아베떼 운 세졸로네", mk: "qa", ans: {es: "Sì, glielo porto subito.", ko: "네, 바로 가져다드릴게요."}},
    {es: "C'è un menù per bambini?", ko: "어린이 메뉴가 있나요?", pr: "체 운 메누 뻬르 밤비니"},
    {es: "Mia figlia ha cinque anni.", ko: "제 딸은 다섯 살이에요.", pr: "미아 필리아 아 친꿰 안니"},
    {es: "Quanti anni ha il bambino?", ko: "아이가 몇 살이에요?", pr: "꽌띠 안니 아 일 밤비노", mk: "qa", ans: {es: "Ha tre anni.", ko: "세 살이에요."}},
    {es: "Dove posso cambiare il pannolino?", ko: "어디서 기저귀를 갈 수 있나요?", pr: "도베 뽀쏘 깜비아레 일 빤놀리노"},
    {es: "Può scaldare il biberon?", ko: "젖병을 데워 주실 수 있나요?", pr: "뿌오 스깔다레 일 비베론"},
    {es: "Una porzione piccola, per favore.", ko: "작은 양으로 주세요.", pr: "우나 뽀르치오네 삐꼴라, 뻬르 파보레", mk: "short"},
    {es: "Avete un lettino per la camera?", ko: "객실에 놓을 아기 침대 있나요?", pr: "아베떼 운 레띠노 뻬르 라 까메라"},
    {es: "C'è un parco giochi qui vicino?", ko: "이 근처에 놀이터가 있나요?", pr: "체 운 빠르꼬 조끼 뀌 비치노"},
    {es: "Ho perso mia figlia! Aiuto!", ko: "딸을 잃어버렸어요! 도와주세요!", pr: "오 뻬르소 미아 필리아! 아이우또!", mk: "short"},
    {es: "Fasciatoio", ko: "기저귀 교환대 (표지판)", pr: "파샤또이오", mk: "look"},
    {es: "Che bella bambina! Come si chiama?", ko: "어쩜 이렇게 예쁜 아이가! 이름이 뭐예요?", pr: "께 벨라 밤비나! 꼬메 시 끼아마", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아 사람들은 아이를 정말 좋아해서 처음 보는 사람도 아이에게 말을 걸거나 칭찬을 건네요. 저녁 식사가 늦은 편인데도 식당에 아이를 데려오는 가족이 많아 아이와 함께 외식하기 좋은 나라예요."},
    {mk: "culture", ko: "아이가 낯선 음식을 거부하면 'pasta in bianco'를 부탁해 보세요. 소스 없이 버터나 올리브유, 파르미자노 치즈만 얹은 파스타로, 메뉴에 없어도 만들어 주는 곳이 많아요."},
    {mk: "lang", ko: "아들은 il figlio, 딸은 la figlia, 아이(남·여)는 il bambino / la bambina예요. 나이는 avere(가지다) 동사로 말해요: Ha cinque anni. = 다섯 살이에요."}
  ],
  vocab: [
    {es: "il bambino / la bambina", ko: "아이 (남/여)"}, {es: "il figlio / la figlia", ko: "아들 / 딸"}, {es: "il seggiolone", ko: "유아용 높은 의자"},
    {es: "il passeggino", ko: "유모차"}, {es: "il pannolino", ko: "기저귀"}, {es: "il biberon", ko: "젖병"},
    {es: "il lettino", ko: "아기 침대"}, {es: "il parco giochi", ko: "놀이터"}, {es: "il giocattolo", ko: "장난감"},
    {es: "il seggiolino auto", ko: "카시트"}, {es: "la pappa", ko: "이유식 (유아어)"}, {es: "il ciuccio", ko: "공갈 젖꼭지"}
  ],
  quiz: [
    {q: "'유아용 의자 있나요?'를 이탈리아어로?", opts: ["Avete un passeggino?", "Avete un seggiolone?", "Avete un lettino?", "Avete un giocattolo?"], a: 1, ex: "il seggiolone = 식탁용 높은 유아 의자. passeggino는 유모차예요."},
    {q: "'Mio figlio ha sei anni.'의 뜻은?", opts: ["아들이 6명이에요.", "아들이 6시에 와요.", "아들은 여섯 살이에요.", "아들과 6년째 여행해요."], a: 2, ex: "이탈리아어는 나이를 avere(가지다) 동사로 말해요."},
    {q: "표지판 'Fasciatoio'는 무엇일까요?", opts: ["기저귀 교환대", "놀이터", "수유실", "어린이 입장료"], a: 0, ex: "fasciare = (붕대·천으로) 감싸다에서 나온 말이에요."},
    {q: "소스 없이 버터·치즈만 얹은 담백한 아이용 파스타는?", opts: ["pasta al forno", "pasta all'arrabbiata", "pasta e fagioli", "pasta in bianco"], a: 3, ex: "in bianco = 하얗게, 즉 토마토소스 없이 담백하게."},
    {q: "아이를 잃어버렸을 때 외칠 말은?", opts: ["Ho perso mia figlia! Aiuto!", "Ho fame!", "Il conto, per favore!", "Che bella bambina!"], a: 0, ex: "perdere(잃다)의 과거 ho perso + Aiuto!(도와주세요)."}
  ],
  poll: {q: "아이와 여행할 때 꼭 챙기는 것은?", opts: ["🧸 좋아하는 장난감", "🍪 간식", "📱 태블릿·영상", "🩹 상비약", "🛒 유모차"]},
  write: {prompt: "식당이나 호텔에서 아이에게 필요한 것을 요청해 보세요.", pattern: "Avete ___ per il bambino?", hint: "un seggiolone / un lettino / un menù / delle matite colorate", example: "Avete un lettino per il bambino?"},
  dialog: { title: "나폴리 피체리아에서 가족 주문하기", lines: [
    {who: "npc", es: "Buonasera! In quanti siete?", ko: "안녕하세요! 몇 분이세요?"},
    {who: "me", opts: [
      {es: "Siamo in tre: due adulti e una bambina. Avete un seggiolone?", ko: "세 명이요. 어른 둘, 여자아이 하나요. 유아용 의자 있나요?", ok: true},
      {es: "Ho tre valigie.", ko: "가방이 세 개 있어요.", ok: false, why: "인원 수를 물었어요."},
      {es: "Sono le tre.", ko: "세 시예요.", ok: false, why: "시간이 아니라 몇 명인지 물었어요."}
    ]},
    {who: "npc", es: "Certo, ve lo porto subito. Quanti anni ha la piccola?", ko: "물론이죠, 바로 가져다드릴게요. 꼬마가 몇 살이에요?"},
    {who: "me", opts: [
      {es: "È alta un metro.", ko: "키가 1미터예요.", ok: false, why: "키가 아니라 나이를 물었어요."},
      {es: "Ha cinque anni.", ko: "다섯 살이에요.", ok: true}
    ]},
    {who: "npc", es: "Che brava! Abbiamo un menù per bambini con pizza piccola e succo di frutta.", ko: "어머 착해라! 작은 피자와 과일 주스가 나오는 어린이 메뉴가 있어요."},
    {who: "me", opts: [
      {es: "Non mi piacciono i bambini.", ko: "저는 아이를 안 좋아해요.", ok: false, why: "가족 식사 자리에서 어울리지 않는 말이에요."},
      {es: "Ottimo! Un menù per bambini, ma la pizza senza salame piccante, per favore.", ko: "좋아요! 어린이 메뉴 하나요. 피자에 매운 살라미는 빼 주세요.", ok: true},
      {es: "Il bagno è occupato.", ko: "화장실이 사용 중이에요.", ok: false, why: "주문과 상관없는 말이에요."}
    ]},
    {who: "npc", es: "Nessun problema. E per voi?", ko: "문제없어요. 두 분은요?"},
    {who: "me", opts: [
      {es: "Ho perso mia figlia!", ko: "딸을 잃어버렸어요!", ok: false, why: "아이는 바로 옆에 있어요. 어른 주문을 해요."},
      {es: "Due margherite e una bottiglia d'acqua naturale.", ko: "마르게리타 두 판과 생수 한 병이요.", ok: true}
    ]},
    {who: "npc", es: "Perfetto! Arrivano subito.", ko: "좋습니다! 금방 나와요."}
  ]}
});
