window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 27. 긴급 상황 ───────── */
window.VAMOS.chapters.push({
  id: "emergencies", part: "safe", no: 27, emoji: "🚨", widget: "signs",
  ko: "긴급 상황", es: "Emergenze", en: "Emergencies",
  scene: "로마 코르소 거리를 걷던 중 일행이 갑자기 쓰러졌어요. 주변 사람에게 도움을 요청하고 112에 전화해 구급차를 부르는 미션입니다.",
  goals: ["큰 소리로 도움을 요청하고 구급차를 부를 수 있다", "112 상담원에게 상황과 위치를 설명할 수 있다", "긴급 상황 표지판을 읽고 이해할 수 있다"],
  phrases: [
    {es: "Aiuto!", ko: "도와주세요!", pr: "아이우또", mk: "short"},
    {es: "Chiamate un'ambulanza!", ko: "구급차를 불러 주세요!", pr: "끼아마떼 우남불란차"},
    {es: "Chiamate il 112!", ko: "112에 전화해 주세요!", pr: "끼아마떼 일 첸또도디치", mk: "short"},
    {es: "Il mio amico si è sentito male.", ko: "제 친구가 갑자기 몸이 안 좋아졌어요.", pr: "일 미오 아미꼬 시 에 센띠또 말레"},
    {es: "È svenuto.", ko: "그가 기절했어요.", pr: "에 스베누또"},
    {es: "C'è un medico?", ko: "의사 계세요?", pr: "체 운 메디꼬"},
    {es: "Respira?", ko: "숨은 쉬나요?", pr: "레스삐라", mk: "qa", ans: {es: "Sì, respira, ma non risponde.", ko: "네, 숨은 쉬는데 반응이 없어요."}},
    {es: "Dove vi trovate?", ko: "지금 어디에 계세요?", pr: "도베 비 뜨로바떼", mk: "qa", ans: {es: "Siamo in Via del Corso, vicino a Piazza Venezia.", ko: "베네치아 광장 근처 코르소 거리에 있어요."}},
    {es: "Al fuoco!", ko: "불이야!", pr: "알 푸오꼬"},
    {es: "Pronto Soccorso", ko: "응급실 (표지판)", pr: "쁘론또 소꼬르소", mk: "look"},
    {es: "Uscita di emergenza", ko: "비상구 (표지판)", pr: "우쉬따 디 에메르젠차", mk: "look"},
    {es: "Resti in linea, l'ambulanza sta arrivando.", ko: "전화를 끊지 마세요, 구급차가 가고 있어요.", pr: "레스띠 인 리네아, 람불란차 스따 아리반도", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "112는 유럽 공통 긴급 번호로, 이탈리아에서도 경찰·구급·소방 모두 연결되고 영어 상담도 가능해요. 의료 긴급 번호 118 등 기존 번호도 지역에 따라 계속 연결됩니다. 전화하면 먼저 '무슨 일인지'와 '어디인지'를 말하세요."},
    {mk: "lang", ko: "Pronto Soccorso는 '응급실'이에요. pronto는 원래 '준비된'이라는 뜻이고, 전화를 받을 때 하는 '여보세요'도 Pronto?예요. 병원 표지판에서 빨간 글씨로 자주 보여요."},
    {mk: "lang", ko: "여러 사람에게 동시에 부탁할 때는 Chiamate!(불러 주세요, 2인칭 복수 명령형), 한 사람에게 정중히 부탁할 때는 Chiami un'ambulanza, per favore!(Lei 명령형)를 써요."}
  ],
  vocab: [
    {es: "l'ambulanza (f)", ko: "구급차"}, {es: "il medico", ko: "의사"}, {es: "l'ospedale (m)", ko: "병원"},
    {es: "il pronto soccorso", ko: "응급실"}, {es: "l'incidente (m)", ko: "사고"}, {es: "il ferito", ko: "부상자"},
    {es: "i vigili del fuoco", ko: "소방대"}, {es: "l'incendio (m)", ko: "화재"}, {es: "il pericolo", ko: "위험"},
    {es: "svenire", ko: "기절하다"}, {es: "respirare", ko: "숨 쉬다"}, {es: "l'uscita di emergenza (f)", ko: "비상구"}
  ],
  quiz: [
    {q: "이탈리아에서 경찰·구급·소방에 모두 연결되는 긴급 번호는?", opts: ["119", "911", "112", "999"], a: 2, ex: "112는 유럽 공통 긴급 번호예요."},
    {q: "'Pronto Soccorso'는?", opts: ["응급실", "약국", "경찰서", "안내소"], a: 0, ex: "병원 응급실 표지판이에요."},
    {q: "'구급차를 불러 주세요!'를 이탈리아어로?", opts: ["Chiamate un taxi!", "Prendete l'autobus!", "Chiamate la polizia!", "Chiamate un'ambulanza!"], a: 3, ex: "l'ambulanza = 구급차."},
    {q: "'È svenuto.'의 뜻은?", opts: ["그가 떠났어요.", "그가 기절했어요.", "그가 잠들었어요.", "그가 넘어졌어요."], a: 1, ex: "svenire = 기절하다."},
    {q: "112 상담원이 'Dove vi trovate?'라고 물으면 무엇을 말해야 할까요?", opts: ["내 이름", "내 국적", "지금 있는 위치", "보험 회사"], a: 2, ex: "trovarsi = (어디에) 있다. 위치를 정확히 말해요."}
  ],
  poll: {q: "여행 전 긴급 상황에 대비해 꼭 하는 일은?", opts: ["📱 긴급 번호 저장", "🛡️ 여행자 보험 가입", "📋 여권 사본 준비", "🏥 숙소 근처 병원 확인", "🙈 특별히 안 함"]},
  write: {prompt: "112 상담원에게 상황과 위치를 알려 보세요.", pattern: "Il mio amico ___. Siamo in ___.", hint: "è svenuto / si è sentito male / si è fatto male + 장소(Via…, Piazza…)", example: "Il mio amico è svenuto. Siamo in Piazza Navona."},
  dialog: { title: "로마 거리에서 일행이 쓰러졌어요", lines: [
    {who: "npc", es: "Signora, tutto bene? Che cosa è successo?", ko: "저기요, 괜찮으세요? 무슨 일이에요?"},
    {who: "me", opts: [
      {es: "Il mio amico si è sentito male! Chiamate un'ambulanza!", ko: "제 친구가 쓰러졌어요! 구급차를 불러 주세요!", ok: true},
      {es: "Tutto bene, grazie.", ko: "괜찮아요, 감사합니다.", ok: false, why: "일행이 쓰러졌으니 도움을 요청해야 해요."}
    ]},
    {who: "npc", es: "Chiamo subito il 112. Ecco, parli Lei con l'operatore.", ko: "바로 112에 전화할게요. 자, 상담원과 직접 말씀하세요."},
    {who: "npc", es: "112, qual è l'emergenza?", ko: "112입니다. 어떤 긴급 상황인가요?"},
    {who: "me", opts: [
      {es: "Vorrei un tavolo per due.", ko: "2인 테이블 부탁해요.", ok: false, why: "식당 예약이 아니에요. 상황과 위치를 말해요."},
      {es: "Mi chiamo Minji e sono coreana.", ko: "제 이름은 민지고 한국인이에요.", ok: false, why: "이름보다 무슨 일인지, 어디인지를 먼저 말해야 해요."},
      {es: "Il mio amico è svenuto. Siamo in Via del Corso, vicino a Piazza Venezia.", ko: "친구가 기절했어요. 베네치아 광장 근처 코르소 거리예요.", ok: true}
    ]},
    {who: "npc", es: "Respira? Risponde quando lo chiama?", ko: "숨은 쉬나요? 부르면 반응하나요?"},
    {who: "me", opts: [
      {es: "Sì, respira, ma non risponde.", ko: "네, 숨은 쉬는데 반응이 없어요.", ok: true},
      {es: "Sì, è italiano.", ko: "네, 이탈리아 사람이에요.", ok: false, why: "국적이 아니라 호흡과 반응을 물었어요."}
    ]},
    {who: "npc", es: "Resti in linea, l'ambulanza sta arrivando. Non lo muova.", ko: "전화 끊지 마세요, 구급차가 가고 있어요. 환자를 움직이지 마세요."},
    {who: "me", opts: [
      {es: "Lo porto in albergo a piedi.", ko: "제가 걸어서 호텔로 데려갈게요.", ok: false, why: "상담원이 환자를 움직이지 말라고 했어요."},
      {es: "Va bene, resto qui con lui.", ko: "알겠어요, 여기 같이 있을게요.", ok: true}
    ]},
    {who: "npc", es: "Brava. L'ambulanza arriva tra cinque minuti.", ko: "잘하셨어요. 구급차가 5분 후 도착합니다."}
  ]}
});

/* ───────── 28. 경찰서 ───────── */
window.VAMOS.chapters.push({
  id: "police", part: "safe", no: 28, emoji: "👮",
  ko: "경찰서", es: "La polizia", en: "Police",
  scene: "로마 지하철 A선에서 가방을 도난당했어요. 가까운 경찰서(commissariato)에 가서 도난 신고를 하고, 보험 청구에 필요한 신고서(denuncia) 사본을 받아 오는 미션입니다.",
  goals: ["도난·분실 사실을 경찰에게 알릴 수 있다", "언제·어디서·무엇을 잃어버렸는지 설명할 수 있다", "보험용 신고서 사본과 대사관 정보를 요청할 수 있다"],
  phrases: [
    {es: "Mi hanno rubato il portafoglio.", ko: "지갑을 도둑맞았어요.", pr: "미 안노 루바또 일 뽀르따폴리오"},
    {es: "Ho perso la borsa.", ko: "가방을 잃어버렸어요.", pr: "오 뻬르소 라 보르사"},
    {es: "Vorrei fare una denuncia.", ko: "신고를 하고 싶어요.", pr: "보레이 파레 우나 데눈챠"},
    {es: "Dov'è il commissariato più vicino?", ko: "가장 가까운 경찰서가 어디예요?", pr: "도베 일 꼼미싸리아또 삐우 비치노"},
    {es: "Quando è successo?", ko: "언제 일어난 일이에요?", pr: "꽌도 에 수체쏘", mk: "qa", ans: {es: "Stamattina, sulla metro A, verso le dieci.", ko: "오늘 아침 10시쯤 지하철 A선에서요."}},
    {es: "Com'era la borsa?", ko: "가방이 어떻게 생겼어요?", pr: "꼬메라 라 보르사", mk: "qa", ans: {es: "Era nera, di pelle, abbastanza grande.", ko: "검은색 가죽이고 꽤 컸어요."}},
    {es: "Dentro c'erano il passaporto e la carta di credito.", ko: "안에 여권과 신용카드가 있었어요.", pr: "덴뜨로 체라노 일 빠싸뽀르또 에 라 까르따 디 끄레디또"},
    {es: "Mi serve una copia della denuncia per l'assicurazione.", ko: "보험용으로 신고서 사본이 필요해요.", pr: "미 세르베 우나 꼬삐아 델라 데눈챠 뻬르 라씨꾸라치오네"},
    {es: "Devo chiamare l'ambasciata coreana.", ko: "한국 대사관에 연락해야 해요.", pr: "데보 끼아마레 람바샤따 꼬레아나"},
    {es: "Al ladro!", ko: "도둑이야!", pr: "알 라드로", mk: "short"},
    {es: "Ufficio oggetti smarriti", ko: "분실물 센터 (표지판)", pr: "우피초 오제띠 스마리띠", mk: "look"},
    {es: "Firmi qui, per favore.", ko: "여기에 서명해 주세요.", pr: "피르미 뀌, 뻬르 파보레", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아에는 국가경찰(Polizia di Stato)과 군 소속 경찰인 카라비니에리(Carabinieri)가 있는데, 어느 쪽에서든 도난 신고(denuncia)를 할 수 있어요. 신고 후에는 보험 청구와 여권 재발급에 필요하니 꼭 사본을 받아 두세요."},
    {mk: "lang", ko: "보험 처리에서는 '도난'과 '분실'이 다르게 다뤄질 수 있어요. 도둑맞았으면 Mi hanno rubato…(누군가 내 ~을 훔쳐 갔다), 스스로 잃어버렸으면 Ho perso…(내가 ~을 잃어버렸다)라고 정확히 구분해 말하세요."},
    {mk: "culture", ko: "여권을 잃어버렸다면 로마에 있는 주이탈리아 대한민국 대사관에 연락해 여행증명서나 긴급 여권 발급을 문의하세요. 붐비는 지하철·버스와 유명 관광지에서는 가방을 앞으로 메고 지퍼를 잠가 두는 것이 좋아요."}
  ],
  vocab: [
    {es: "la polizia", ko: "경찰"}, {es: "il commissariato", ko: "경찰서"}, {es: "la denuncia", ko: "신고(서)"},
    {es: "il ladro", ko: "도둑"}, {es: "il borseggiatore", ko: "소매치기"}, {es: "il furto", ko: "절도, 도난"},
    {es: "il portafoglio", ko: "지갑"}, {es: "il passaporto", ko: "여권"}, {es: "l'ambasciata (f)", ko: "대사관"},
    {es: "l'assicurazione (f)", ko: "보험"}, {es: "rubare", ko: "훔치다"}, {es: "perdere", ko: "잃어버리다"}
  ],
  quiz: [
    {q: "'지갑을 도둑맞았어요'를 이탈리아어로?", opts: ["Ho perso il portafoglio.", "Mi hanno rubato il portafoglio.", "Ho comprato un portafoglio.", "Il portafoglio è caro."], a: 1, ex: "rubare = 훔치다. 직접 잃어버린 경우는 Ho perso."},
    {q: "보험 청구를 위해 경찰서에서 받아야 하는 서류는?", opts: ["la ricetta", "lo scontrino", "il biglietto", "la copia della denuncia"], a: 3, ex: "la denuncia = 신고서. 사본(copia)을 꼭 받아 두세요."},
    {q: "'Ufficio oggetti smarriti'는?", opts: ["분실물 센터", "관광 안내소", "환전소", "세관"], a: 0, ex: "smarrito = 잃어버린, oggetti = 물건들."},
    {q: "경찰이 'Quando è successo?'라고 물으면 무엇을 답할까요?", opts: ["무엇을 잃어버렸는지", "가방 색깔", "언제 일어났는지", "내 숙소 주소"], a: 2, ex: "quando = 언제."},
    {q: "도둑을 보고 외치는 말은?", opts: ["Al fuoco!", "Al ladro!", "Salute!", "Pronto!"], a: 1, ex: "Al ladro! = 도둑이야! Al fuoco!는 '불이야!'예요."}
  ],
  poll: {q: "여행 중 귀중품은 어떻게 보관하나요?", opts: ["👝 앞으로 메는 가방", "🧥 안주머니", "🔐 숙소 금고", "💳 카드만 한 장", "📱 휴대폰에 모바일 페이"]},
  write: {prompt: "경찰에게 잃어버린 물건을 설명해 보세요.", pattern: "Mi hanno rubato ___. Dentro c'erano ___.", hint: "la borsa / lo zaino / il portafoglio + 안에 든 물건", example: "Mi hanno rubato lo zaino. Dentro c'erano il passaporto e il telefono."},
  dialog: { title: "로마 경찰서에서 도난 신고하기", lines: [
    {who: "npc", es: "Buongiorno. Mi dica.", ko: "안녕하세요. 말씀하세요."},
    {who: "me", opts: [
      {es: "Vorrei un caffè, per favore.", ko: "커피 한 잔 주세요.", ok: false, why: "여기는 바가 아니라 경찰서예요."},
      {es: "Vorrei fare una denuncia. Mi hanno rubato la borsa.", ko: "신고하고 싶어요. 가방을 도둑맞았어요.", ok: true}
    ]},
    {who: "npc", es: "Mi dispiace. Quando e dove è successo?", ko: "안됐네요. 언제, 어디서 일어난 일이죠?"},
    {who: "me", opts: [
      {es: "Domani pomeriggio.", ko: "내일 오후요.", ok: false, why: "이미 일어난 일이니 과거 시점으로 말해요."},
      {es: "Stamattina, sulla metro A, verso le dieci.", ko: "오늘 아침 10시쯤 지하철 A선에서요.", ok: true},
      {es: "Sono di Seul.", ko: "서울에서 왔어요.", ok: false, why: "출신이 아니라 시간과 장소를 물었어요."}
    ]},
    {who: "npc", es: "Com'era la borsa e che cosa c'era dentro?", ko: "가방은 어떻게 생겼고 안에 뭐가 있었나요?"},
    {who: "me", opts: [
      {es: "Era molto buona.", ko: "아주 맛있었어요.", ok: false, why: "buono는 주로 음식 맛에 쓰는 말이에요. 가방의 모양과 내용물을 설명해요."},
      {es: "Ho fame.", ko: "배고파요.", ok: false, why: "질문과 상관없는 말이에요."},
      {es: "Era nera, di pelle. Dentro c'erano il passaporto e il portafoglio.", ko: "검은 가죽 가방이에요. 안에 여권과 지갑이 있었어요.", ok: true}
    ]},
    {who: "npc", es: "Va bene. Firmi qui, per favore. Questa è la Sua copia della denuncia.", ko: "알겠습니다. 여기 서명해 주세요. 이건 신고서 사본입니다."},
    {who: "me", opts: [
      {es: "Grazie. Mi serve per l'assicurazione. Sa dov'è l'ambasciata coreana?", ko: "감사합니다. 보험 처리에 필요해요. 한국 대사관이 어디인지 아세요?", ok: true},
      {es: "Non firmo niente.", ko: "아무것도 서명 안 해요.", ok: false, why: "서명해야 신고가 접수되고 사본을 받을 수 있어요."}
    ]},
    {who: "npc", es: "Sì, è qui a Roma. Le scrivo l'indirizzo e il numero di telefono.", ko: "네, 여기 로마에 있어요. 주소와 전화번호를 적어 드릴게요."}
  ]}
});

/* ───────── 29. 건강·약국 ───────── */
window.VAMOS.chapters.push({
  id: "health", part: "safe", no: 29, emoji: "🩺", widget: "body",
  ko: "건강·약국", es: "La salute", en: "Health",
  scene: "피렌체 여행 사흘째, 열이 나고 목이 아파요. 초록 십자가 간판의 약국(farmacia)에서 증상을 설명하고, 약 복용법을 확인한 뒤 필요하면 진료를 받는 미션입니다.",
  goals: ["아픈 곳과 증상을 설명할 수 있다", "알레르기와 복용 중인 약을 말할 수 있다", "약 복용 횟수와 방법을 묻고 이해할 수 있다"],
  phrases: [
    {es: "Mi sento male.", ko: "몸이 안 좋아요.", pr: "미 센또 말레", mk: "short"},
    {es: "Ho la febbre.", ko: "열이 나요.", pr: "오 라 페브레"},
    {es: "Mi fa male la gola.", ko: "목이 아파요.", pr: "미 파 말레 라 골라"},
    {es: "Ho mal di testa.", ko: "머리가 아파요.", pr: "오 말 디 떼스따"},
    {es: "Da quanto tempo sta male?", ko: "언제부터 아프셨어요?", pr: "다 꽌또 뗌뽀 스따 말레", mk: "qa", ans: {es: "Da ieri sera.", ko: "어젯밤부터요."}},
    {es: "Ha qualcosa per il raffreddore?", ko: "감기약 있나요?", pr: "아 꽐꼬자 뻬르 일 라프레도레"},
    {es: "Sono allergica alla penicillina.", ko: "페니실린 알레르기가 있어요. (여성)", pr: "소노 알레르지까 알라 뻬니칠리나"},
    {es: "Ho bisogno di un medico.", ko: "의사가 필요해요.", pr: "오 비조뇨 디 운 메디꼬"},
    {es: "Ci vuole la ricetta?", ko: "처방전이 필요한가요?", pr: "치 부올레 라 리체따", mk: "qa", ans: {es: "No, è un farmaco da banco.", ko: "아니요, 처방전 없이 사는 약이에요."}},
    {es: "Quante volte al giorno devo prenderlo?", ko: "하루에 몇 번 먹어야 하나요?", pr: "꽌떼 볼떼 알 조르노 데보 쁘렌데를로"},
    {es: "Farmacia di turno", ko: "당번 약국 (야간·휴일 영업 안내)", pr: "파르마치아 디 뚜르노", mk: "look"},
    {es: "Una compressa ogni otto ore, dopo i pasti.", ko: "식후에 8시간마다 한 알씩이요.", pr: "우나 꼼쁘레싸 온니 오또 오레, 도뽀 이 빠스띠", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아 약국은 초록 십자가 간판으로 찾을 수 있고, 약사가 증상을 듣고 가벼운 약을 추천해 줘요. 밤이나 휴일에 문을 여는 당번 약국(farmacia di turno) 목록은 약국 문에 붙어 있어요."},
    {mk: "lang", ko: "'~가 아파요'는 Mi fa male + 단수(la testa, la gola), Mi fanno male + 복수(i piedi, le gambe)예요. 자주 쓰는 증상은 Ho mal di + 부위로 간단히 말해요: Ho mal di testa / di gola / di pancia."},
    {mk: "culture", ko: "여름 휴양지에서는 관광객을 위한 임시 진료소(guardia medica turistica)가 운영되기도 해요. 진료비 영수증과 진단서를 받아 두면 귀국 후 여행자 보험 청구에 도움이 돼요."}
  ],
  vocab: [
    {es: "la farmacia", ko: "약국"}, {es: "il farmacista", ko: "약사"}, {es: "la ricetta", ko: "처방전 / 레시피"},
    {es: "la febbre", ko: "열"}, {es: "il raffreddore", ko: "감기"}, {es: "la tosse", ko: "기침"},
    {es: "la compressa", ko: "알약"}, {es: "lo sciroppo", ko: "시럽약"}, {es: "il cerotto", ko: "반창고"},
    {es: "l'allergia (f)", ko: "알레르기"}, {es: "la testa", ko: "머리"}, {es: "la pancia", ko: "배"}
  ],
  quiz: [
    {q: "'목이 아파요'를 이탈리아어로?", opts: ["Mi fa male la gola.", "Ho la gola.", "Mi fa male la testa.", "Sono gola."], a: 0, ex: "la gola = 목(구멍). Mi fa male + 아픈 부위."},
    {q: "'Ho la febbre.'의 뜻은?", opts: ["추워요.", "기침해요.", "배가 아파요.", "열이 나요."], a: 3, ex: "la febbre = 열."},
    {q: "다리(복수)가 아플 때 알맞은 표현은?", opts: ["Mi fa male le gambe.", "Mi fanno male le gambe.", "Ho male gambe.", "Mi fanno male la gamba."], a: 1, ex: "복수 명사(le gambe) 앞에서는 fanno."},
    {q: "밤늦게 문을 연 약국을 찾으려면 어떤 안내를 찾아야 할까요?", opts: ["Farmacia chiusa", "Pronto Soccorso", "Farmacia di turno", "Ufficio informazioni"], a: 2, ex: "di turno = 당번의. 야간·휴일 당번 약국 목록이에요."},
    {q: "'Ci vuole la ricetta?'에서 la ricetta의 뜻은?", opts: ["처방전", "영수증", "요리법", "보험증"], a: 0, ex: "ricetta는 '처방전'과 '요리 레시피' 두 뜻이 있어요. 약국에서는 처방전!"}
  ],
  poll: {q: "해외여행 갈 때 꼭 챙기는 상비약은?", opts: ["💊 해열·진통제", "🤧 감기약", "🩹 밴드·소독약", "🍵 소화제", "😷 아무것도 안 챙김"]},
  write: {prompt: "약사에게 증상을 설명해 보세요.", pattern: "Ho ___ e mi fa male ___.", hint: "la febbre / la tosse / il raffreddore + la testa / la gola / la pancia", example: "Ho la tosse e mi fa male la gola."},
  dialog: { title: "피렌체 약국에서 증상 설명하기", lines: [
    {who: "npc", es: "Buongiorno, mi dica.", ko: "안녕하세요, 말씀하세요."},
    {who: "me", opts: [
      {es: "Buongiorno. Ho mal di gola e un po' di febbre.", ko: "안녕하세요. 목이 아프고 열이 좀 나요.", ok: true},
      {es: "Mi fa male il conto.", ko: "계산서가 아파요.", ok: false, why: "il conto는 계산서예요. 아픈 신체 부위를 말해요."}
    ]},
    {who: "npc", es: "Da quanto tempo sta male?", ko: "언제부터 아프셨어요?"},
    {who: "me", opts: [
      {es: "Alle tre.", ko: "세 시에요.", ok: false, why: "'언제부터'를 물었으니 da + 시점으로 답해요."},
      {es: "Da ieri sera.", ko: "어젯밤부터요.", ok: true}
    ]},
    {who: "npc", es: "È allergica a qualche farmaco?", ko: "약 알레르기가 있으세요?"},
    {who: "me", opts: [
      {es: "Sì, sono allergica alla pizza.", ko: "네, 피자 알레르기가 있어요.", ok: false, why: "약 알레르기를 물었어요."},
      {es: "Sì, sono allergica alla penicillina.", ko: "네, 페니실린 알레르기가 있어요.", ok: true},
      {es: "Non lo so, ho fame.", ko: "모르겠어요, 배고파요.", ok: false, why: "약을 고르는 데 중요한 정보니 정확히 답해요."}
    ]},
    {who: "npc", es: "Allora Le do queste pastiglie per la gola e il paracetamolo per la febbre.", ko: "그럼 목에 좋은 사탕형 약과 해열용 파라세타몰을 드릴게요."},
    {who: "me", opts: [
      {es: "Lo prendo tutto adesso.", ko: "지금 한꺼번에 다 먹을게요.", ok: false, why: "약은 정해진 양과 횟수를 지켜야 해요. 복용법을 물어보세요."},
      {es: "Quante volte al giorno devo prenderlo?", ko: "하루에 몇 번 먹어야 하나요?", ok: true}
    ]},
    {who: "npc", es: "Una compressa ogni otto ore, al massimo tre al giorno. Se la febbre non passa, vada dal medico.", ko: "8시간마다 한 알, 하루 최대 세 알이에요. 열이 안 내리면 병원에 가세요."},
    {who: "me", opts: [
      {es: "Grazie mille, è stata molto gentile.", ko: "정말 감사합니다, 친절하셨어요.", ok: true},
      {es: "Buon appetito!", ko: "맛있게 드세요!", ok: false, why: "약국에서 마무리하는 인사로 어울리지 않아요."}
    ]}
  ]}
});

/* ───────── 30. 레스토랑·바 ───────── */
window.VAMOS.chapters.push({
  id: "eatingout", part: "food", no: 30, emoji: "🍽️", widget: "menu",
  ko: "레스토랑·바", es: "Mangiare fuori", en: "Eating Out",
  scene: "로마 트라스테베레의 트라토리아에서 점심을 먹어요. 자리를 잡고, 전채·첫 요리(primo)·두 번째 요리(secondo)를 주문한 뒤, 디저트와 에스프레소로 마무리하고 계산까지 마치는 미션입니다.",
  goals: ["자리를 요청하고 예약 여부를 말할 수 있다", "primo·secondo 순서로 음식과 음료를 주문할 수 있다", "음식에 대한 감상을 말하고 계산을 요청할 수 있다"],
  phrases: [
    {es: "Un tavolo per due, per favore.", ko: "두 명 자리 부탁해요.", pr: "운 따볼로 뻬르 두에, 뻬르 파보레", mk: "short"},
    {es: "Avete una prenotazione?", ko: "예약하셨어요?", pr: "아베떼 우나 쁘레노따치오네", mk: "qa", ans: {es: "Sì, a nome Kim, per le otto.", ko: "네, 김으로 8시에 했어요."}},
    {es: "Posso vedere il menù?", ko: "메뉴판 좀 볼 수 있을까요?", pr: "뽀쏘 베데레 일 메누"},
    {es: "Che cosa ci consiglia?", ko: "무엇을 추천하세요?", pr: "께 꼬자 치 꼰실리아", mk: "qa", ans: {es: "Oggi la carbonara è ottima.", ko: "오늘은 카르보나라가 아주 좋아요."}},
    {es: "Per primo prendo i rigatoni all'amatriciana.", ko: "첫 요리로 리가토니 아마트리치아나 할게요.", pr: "뻬르 쁘리모 쁘렌도 이 리가또니 알라마뜨리치아나"},
    {es: "Per secondo vorrei il pollo arrosto con le patate.", ko: "두 번째 요리는 감자를 곁들인 통닭구이로 할게요.", pr: "뻬르 세꼰도 보레이 일 뽈로 아로스또 꼰 레 빠따떼"},
    {es: "Mezzo litro di vino rosso della casa.", ko: "하우스 레드 와인 500ml 주세요.", pr: "메쪼 리뜨로 디 비노 로쏘 델라 까자"},
    {es: "Acqua naturale o frizzante?", ko: "일반 물이요, 탄산수요?", pr: "아꽈 나뚜랄레 오 프리짠떼", mk: "listen"},
    {es: "Era tutto buonissimo!", ko: "전부 정말 맛있었어요!", pr: "에라 뚜또 부오니씨모"},
    {es: "Ci porta il conto, per favore?", ko: "계산서 갖다주시겠어요?", pr: "치 뽀르따 일 꼰또, 뻬르 파보레"},
    {es: "Un caffè al banco, per favore.", ko: "카운터에서 에스프레소 한 잔 주세요.", pr: "운 까페 알 반꼬, 뻬르 파보레"},
    {es: "Coperto € 2,50", ko: "자릿세 2.5유로 (메뉴판 하단 표기)", pr: "꼬뻬르또 두에 에우로 에 친꽌따", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "이탈리아 메뉴는 antipasto(전채) → primo(파스타·리소토·수프) → secondo(고기·생선) + contorno(곁들이 채소) → dolce(디저트) 순서예요. 모든 코스를 다 시킬 필요는 없고, primo 하나나 secondo 하나만 주문해도 괜찮아요."},
    {mk: "culture", ko: "바에서 un caffè라고 하면 에스프레소가 나와요. 카푸치노는 주로 아침에 마시는 음료라 식후에는 에스프레소를 더 많이 마셔요. 카운터에 서서 마시면(al banco) 테이블에 앉을 때(al tavolo)보다 저렴한 곳이 많아요."},
    {mk: "culture", ko: "이탈리아 식당에서는 손님이 요청하기 전에 계산서를 가져다주지 않는 경우가 많아요. 서두르지 않고 식사를 즐기라는 배려이니, 다 먹었으면 Il conto, per favore!라고 먼저 말하세요."}
  ],
  vocab: [
    {es: "il menù", ko: "메뉴판"}, {es: "l'antipasto (m)", ko: "전채"}, {es: "il primo", ko: "첫 요리 (파스타·리소토 등)"},
    {es: "il secondo", ko: "두 번째 요리 (고기·생선)"}, {es: "il contorno", ko: "곁들이 채소"}, {es: "il dolce", ko: "디저트"},
    {es: "il cameriere / la cameriera", ko: "웨이터 (남/여)"}, {es: "la prenotazione", ko: "예약"}, {es: "il vino della casa", ko: "하우스 와인"},
    {es: "l'acqua frizzante (f)", ko: "탄산수"}, {es: "il bicchiere", ko: "유리잔"}, {es: "la forchetta", ko: "포크"}
  ],
  quiz: [
    {q: "이탈리아 메뉴에서 파스타·리소토가 속하는 코스는?", opts: ["il secondo", "il dolce", "il contorno", "il primo"], a: 3, ex: "primo = 첫 요리. 고기·생선은 secondo."},
    {q: "바에서 'un caffè'를 주문하면 무엇이 나올까요?", opts: ["에스프레소", "아메리카노", "카푸치노", "아이스커피"], a: 0, ex: "이탈리아에서 caffè는 기본적으로 에스프레소예요."},
    {q: "'Acqua naturale o frizzante?'에서 frizzante는?", opts: ["차가운", "탄산이 있는", "병에 든", "수돗물"], a: 1, ex: "naturale = 탄산 없는 일반 물, frizzante = 탄산수."},
    {q: "식사 후 계산서를 요청하는 말은?", opts: ["Il menù, per favore.", "Un tavolo, per favore.", "Il conto, per favore.", "Buon appetito!"], a: 2, ex: "il conto = 계산서."},
    {q: "'Era tutto buonissimo!'의 뜻은?", opts: ["모두 비쌌어요!", "전부 정말 맛있었어요!", "다 먹었어요!", "전부 차가웠어요!"], a: 1, ex: "buonissimo = 아주 맛있는 (buono + -issimo)."}
  ],
  poll: {q: "이탈리아 코스 중 가장 기대되는 것은?", opts: ["🥗 antipasto", "🍝 primo", "🥩 secondo", "🍰 dolce", "☕ 마무리 에스프레소"]},
  write: {prompt: "웨이터에게 코스를 주문해 보세요.", pattern: "Per primo prendo ___ e per secondo ___.", hint: "gli spaghetti alla carbonara / il risotto + la bistecca / il pesce alla griglia", example: "Per primo prendo gli spaghetti alla carbonara e per secondo il pesce alla griglia."},
  dialog: { title: "로마 트라토리아에서 점심 주문하기", lines: [
    {who: "npc", es: "Buongiorno! Avete prenotato?", ko: "안녕하세요! 예약하셨어요?"},
    {who: "me", opts: [
      {es: "Sì, il conto.", ko: "네, 계산서요.", ok: false, why: "막 도착했으니 계산은 아직이에요."},
      {es: "No. Un tavolo per due, per favore.", ko: "아니요. 두 명 자리 부탁해요.", ok: true}
    ]},
    {who: "npc", es: "Prego, accomodatevi. Ecco il menù. Da bere?", ko: "이쪽으로 앉으세요. 메뉴판입니다. 음료는요?"},
    {who: "me", opts: [
      {es: "Una bottiglia d'acqua frizzante e mezzo litro di vino rosso della casa.", ko: "탄산수 한 병과 하우스 레드 와인 500ml요.", ok: true},
      {es: "Un cappuccino grande con la carbonara.", ko: "카르보나라랑 큰 카푸치노요.", ok: false, why: "이탈리아에서는 식사에 카푸치노를 곁들이지 않는 편이에요. 물이나 와인이 일반적이에요."},
      {es: "Ho perso il menù.", ko: "메뉴판을 잃어버렸어요.", ok: false, why: "방금 메뉴판을 받았어요."}
    ]},
    {who: "npc", es: "Benissimo. E da mangiare?", ko: "좋습니다. 음식은요?"},
    {who: "me", opts: [
      {es: "Per dolce, il pollo arrosto.", ko: "디저트로 통닭구이요.", ok: false, why: "통닭구이는 secondo(두 번째 요리)예요."},
      {es: "Non ho fame, grazie.", ko: "배 안 고파요, 고마워요.", ok: false, why: "식사하러 들어왔으니 주문을 해요."},
      {es: "Per primo i rigatoni all'amatriciana e per secondo il pollo arrosto.", ko: "첫 요리는 리가토니 아마트리치아나, 두 번째 요리는 통닭구이요.", ok: true}
    ]},
    {who: "npc", es: "Ottima scelta! ... Allora, vi è piaciuto? Un dolce o un caffè?", ko: "탁월한 선택이에요! … 자, 맛있게 드셨어요? 디저트나 커피 하실래요?"},
    {who: "me", opts: [
      {es: "Era tutto buonissimo! Due caffè e il conto, per favore.", ko: "전부 정말 맛있었어요! 에스프레소 두 잔과 계산서 주세요.", ok: true},
      {es: "Avete una prenotazione?", ko: "예약하셨어요?", ok: false, why: "그건 직원이 손님에게 묻는 말이에요."}
    ]},
    {who: "npc", es: "Grazie a voi! Arrivano subito.", ko: "저희가 감사하죠! 바로 가져다드릴게요."}
  ]}
});

/* ───────── 31. 장보기·요리 ───────── */
window.VAMOS.chapters.push({
  id: "selfcatering", part: "food", no: 31, emoji: "🛒",
  ko: "장보기·요리", es: "Fare la spesa", en: "Self-Catering",
  scene: "볼로냐의 숙소에 머물며 직접 저녁을 해 먹기로 했어요. 구시가지 시장의 채소 가게와 식료품점에서 원하는 양만큼 재료를 사고 조리법도 물어보는 미션입니다.",
  goals: ["etto·chilo 단위로 원하는 양을 말할 수 있다", "가격을 묻고 맛보기를 요청할 수 있다", "추가 주문 여부에 답하고 계산을 마칠 수 있다"],
  phrases: [
    {es: "Vorrei un etto di prosciutto crudo.", ko: "프로슈토 100g 주세요.", pr: "보레이 운 에또 디 쁘로슈또 끄루도"},
    {es: "Mezzo chilo di pomodori, per favore.", ko: "토마토 500g 주세요.", pr: "메쪼 낄로 디 뽀모도리, 뻬르 파보레"},
    {es: "Quanto costano le pesche?", ko: "복숭아는 얼마예요?", pr: "꽌또 꼬스따노 레 뻬스께", mk: "qa", ans: {es: "Tre euro al chilo.", ko: "1kg에 3유로예요."}},
    {es: "Posso assaggiare?", ko: "맛봐도 될까요?", pr: "뽀쏘 아싸자레", mk: "qa", ans: {es: "Certo, prego!", ko: "물론이죠, 드셔 보세요!"}},
    {es: "Un pezzo di parmigiano, circa trecento grammi.", ko: "파르미자노 치즈 한 덩이, 300g 정도요.", pr: "운 뻬쪼 디 빠르미자노, 치르까 뜨레첸또 그람미"},
    {es: "Sono maturi?", ko: "잘 익었나요?", pr: "소노 마뚜리"},
    {es: "Come si cucinano i tortellini?", ko: "토르텔리니는 어떻게 요리해요?", pr: "꼬메 시 꾸치나노 이 또르뗄리니"},
    {es: "Basta così, grazie.", ko: "그거면 됐어요, 감사합니다.", pr: "바스따 꼬지, 그라찌에", mk: "short"},
    {es: "Mi dà una busta?", ko: "봉투 하나 주시겠어요?", pr: "미 다 우나 부스따", mk: "short"},
    {es: "Dov'è il supermercato più vicino?", ko: "가장 가까운 슈퍼마켓이 어디예요?", pr: "도베 일 수뻬르메르까또 삐우 비치노"},
    {es: "Non toccare la frutta", ko: "과일을 만지지 마세요 (가게 안내문)", pr: "논 또까레 라 프루따", mk: "look"},
    {es: "Le serve altro?", ko: "더 필요한 거 있으세요?", pr: "레 세르베 알뜨로", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "이탈리아 시장과 식료품점에서는 100g을 un etto라고 해요. 햄·치즈는 un etto, due etti처럼 주문하고, 채소·과일은 mezzo chilo(500g), un chilo(1kg)로 말해요."},
    {mk: "culture", ko: "시장에서는 과일·채소를 맨손으로 고르지 말고 상인에게 골라 달라고 하는 것이 예의예요. 슈퍼마켓에서는 비닐장갑을 끼고 골라 직접 저울에 달아 가격표를 붙인 뒤 계산대로 가져가요. 장바구니 봉투는 보통 유료예요."},
    {mk: "culture", ko: "작은 도시의 상점은 점심 무렵 몇 시간 문을 닫거나(pausa pranzo) 일요일에 쉬는 곳이 있어요. 시장은 오전에 가야 신선한 재료가 많아요."}
  ],
  vocab: [
    {es: "il mercato", ko: "시장"}, {es: "il supermercato", ko: "슈퍼마켓"}, {es: "un etto", ko: "100그램"},
    {es: "un chilo", ko: "1킬로그램"}, {es: "la fetta", ko: "조각, 슬라이스"}, {es: "il pezzo", ko: "덩어리, 조각"},
    {es: "la verdura", ko: "채소"}, {es: "la frutta", ko: "과일"}, {es: "il formaggio", ko: "치즈"},
    {es: "il pane", ko: "빵"}, {es: "la busta", ko: "봉투"}, {es: "la pentola", ko: "냄비"}
  ],
  quiz: [
    {q: "'un etto'는 몇 그램일까요?", opts: ["10g", "100g", "500g", "1kg"], a: 1, ex: "un etto = 100g. due etti = 200g."},
    {q: "'토마토 500g 주세요'를 이탈리아어로?", opts: ["Mezzo chilo di pomodori, per favore.", "Un etto di pomodori, per favore.", "Cinque pomodori, per favore.", "Un chilo di pomodori, per favore."], a: 0, ex: "mezzo chilo = 반 킬로 = 500g."},
    {q: "상인이 'Le serve altro?'라고 묻는 것은?", opts: ["봉투가 필요한지", "카드로 낼지", "더 필요한 게 있는지", "맛보고 싶은지"], a: 2, ex: "altro = 다른 것. 더 필요 없으면 Basta così, grazie."},
    {q: "이탈리아 시장에서 과일을 고르는 매너로 알맞은 것은?", opts: ["손으로 눌러 보며 고른다", "맛을 보고 다시 놓는다", "봉투에 마음대로 담는다", "상인에게 골라 달라고 한다"], a: 3, ex: "시장에서는 상인이 골라 주는 것이 일반적이에요."},
    {q: "'Posso assaggiare?'의 뜻은?", opts: ["계산해도 될까요?", "맛봐도 될까요?", "만져 봐도 될까요?", "포장해 주세요."], a: 1, ex: "assaggiare = 맛보다."}
  ],
  poll: {q: "해외 숙소에서 직접 요리한다면 무엇을 만들고 싶나요?", opts: ["🍝 토마토 파스타", "🥟 토르텔리니", "🥗 카프레제 샐러드", "🍳 오믈렛", "🍜 결국 라면"]},
  write: {prompt: "시장에서 원하는 양을 주문해 보세요.", pattern: "Vorrei ___ di ___, per favore.", hint: "un etto / due etti / mezzo chilo / un chilo + 식재료", example: "Vorrei due etti di mortadella, per favore."},
  dialog: { title: "볼로냐 시장에서 재료 사기", lines: [
    {who: "npc", es: "Buongiorno, signora! Che cosa Le do?", ko: "안녕하세요, 손님! 뭘 드릴까요?"},
    {who: "me", opts: [
      {es: "Prendo una camera singola.", ko: "싱글룸으로 할게요.", ok: false, why: "호텔이 아니라 시장 가판대예요."},
      {es: "Mezzo chilo di pomodori, per favore. Sono maturi?", ko: "토마토 500g 주세요. 잘 익었나요?", ok: true}
    ]},
    {who: "npc", es: "Maturissimi! Per il sugo sono perfetti. Altro?", ko: "아주 잘 익었어요! 소스용으로 딱이에요. 또요?"},
    {who: "me", opts: [
      {es: "Sì, quanto costano le pesche?", ko: "네, 복숭아는 얼마예요?", ok: true},
      {es: "Ho la febbre.", ko: "열이 나요.", ok: false, why: "장보기와 상관없는 말이에요."}
    ]},
    {who: "npc", es: "Tre euro al chilo. Vuole assaggiarne una?", ko: "1kg에 3유로예요. 하나 맛보실래요?"},
    {who: "me", opts: [
      {es: "Le tocco tutte per scegliere.", ko: "고르려고 전부 만져 볼게요.", ok: false, why: "이탈리아 시장에서 과일을 맨손으로 만지는 건 실례예요."},
      {es: "No, sono allergica ai pomodori.", ko: "아니요, 저 토마토 알레르기 있어요.", ok: false, why: "방금 토마토를 샀으니 앞뒤가 맞지 않아요."},
      {es: "Sì, grazie! Mmm, buonissima. Ne prendo un chilo.", ko: "네, 감사해요! 음, 정말 맛있네요. 1kg 주세요.", ok: true}
    ]},
    {who: "npc", es: "Allora: pomodori e pesche, sono quattro euro e cinquanta. Le serve altro?", ko: "자, 토마토와 복숭아 합쳐서 4.5유로예요. 더 필요한 거 있으세요?"},
    {who: "me", opts: [
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "시장에서는 계산서를 부르지 않고 바로 돈을 내요."},
      {es: "Basta così, grazie. Ecco cinque euro.", ko: "그거면 됐어요, 감사합니다. 여기 5유로요.", ok: true}
    ]},
    {who: "npc", es: "Ecco il resto, cinquanta centesimi. Buona giornata!", ko: "거스름돈 50센트요. 좋은 하루 보내세요!"}
  ]}
});

/* ───────── 32. 채식·알레르기 ───────── */
window.VAMOS.chapters.push({
  id: "vegetarian", part: "food", no: 32, emoji: "🥗",
  ko: "채식·알레르기", es: "Cucina vegetariana e diete speciali", en: "Vegetarian & Special Meals",
  scene: "제노바에서 함께 출장 온 동료는 채식주의자이고, 나는 견과류 알레르기가 있어요. 레스토랑에서 식단 조건을 정확히 전달하고 숨은 재료까지 확인해 안전한 메뉴를 고르는 미션입니다.",
  goals: ["채식·비건 식단을 설명할 수 있다", "알레르기를 정확하고 심각하게 전달할 수 있다", "요리에 숨은 재료(육수·잣·치즈 등)를 확인할 수 있다"],
  phrases: [
    {es: "Sono vegetariano.", ko: "저는 채식주의자예요. (남성)", pr: "소노 베제따리아노"},
    {es: "Non mangio né carne né pesce.", ko: "고기도 생선도 안 먹어요.", pr: "논 만조 네 까르네 네 뻬셰"},
    {es: "Sono allergica alla frutta a guscio.", ko: "저는 견과류 알레르기가 있어요. (여성)", pr: "소노 알레르지까 알라 프루따 아 구쇼"},
    {es: "C'è carne in questo piatto?", ko: "이 요리에 고기가 들어가나요?", pr: "체 까르네 인 꿰스또 삐아또", mk: "qa", ans: {es: "Sì, c'è un po' di pancetta.", ko: "네, 판체타(베이컨)가 조금 들어가요."}},
    {es: "Ci sono pinoli o noci nel pesto?", ko: "페스토에 잣이나 호두가 들어가나요?", pr: "치 소노 삐놀리 오 노치 넬 뻬스또"},
    {es: "Il brodo è vegetale?", ko: "육수는 채소 육수인가요?", pr: "일 브로도 에 베제딸레"},
    {es: "Può prepararlo senza formaggio?", ko: "치즈 없이 만들어 주실 수 있나요?", pr: "뿌오 쁘레빠라를로 센차 포르마조"},
    {es: "Avete piatti senza glutine?", ko: "글루텐 프리 요리 있나요?", pr: "아베떼 삐아띠 센차 글루띠네", mk: "qa", ans: {es: "Sì, abbiamo anche la pasta senza glutine.", ko: "네, 글루텐 프리 파스타도 있어요."}},
    {es: "È molto grave: posso finire in ospedale.", ko: "아주 심각해요. 병원에 실려 갈 수도 있어요.", pr: "에 몰또 그라베: 뽀쏘 피니레 인 오스뻬달레"},
    {es: "Niente carne, per favore.", ko: "고기는 빼 주세요.", pr: "니엔떼 까르네, 뻬르 파보레", mk: "short"},
    {es: "Allergeni", ko: "알레르기 유발 성분 (메뉴판 표기)", pr: "알레르제니", mk: "look"},
    {es: "Le consiglio la pasta alla Norma: è senza carne.", ko: "파스타 알라 노르마를 추천해요. 고기가 안 들어가요.", pr: "레 꼰실리오 라 빠스따 알라 노르마: 에 센차 까르네", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "제노바식 바질 페스토(pesto alla genovese)에는 전통적으로 잣(pinoli)이 들어가요. 견과류 알레르기가 있다면 페스토 요리는 반드시 확인하세요. EU 규정에 따라 식당은 알레르기 유발 성분(allergeni) 정보를 손님에게 제공해야 해요."},
    {mk: "culture", ko: "채식주의자라면 숨은 재료를 조심하세요. 리소토와 수프는 고기 육수(brodo di carne)로 끓이는 경우가 많고, 소스에 안초비(acciughe)나 돼지기름(strutto)이 들어가기도 해요. 파르미자노 같은 전통 치즈는 동물성 레닛으로 만들어 엄격한 채식주의자는 피하기도 해요."},
    {mk: "lang", ko: "vegetariano/vegetariana는 고기·생선을 먹지 않는 사람, vegano/vegana는 유제품·달걀까지 먹지 않는 사람이에요. '~에 알레르기가 있다'는 essere allergico/allergica a + 명사예요."}
  ],
  vocab: [
    {es: "vegetariano / vegetariana", ko: "채식주의자(의)"}, {es: "vegano / vegana", ko: "비건(의)"}, {es: "la frutta a guscio", ko: "견과류"},
    {es: "i pinoli", ko: "잣"}, {es: "le noci", ko: "호두"}, {es: "le arachidi", ko: "땅콩"},
    {es: "il glutine", ko: "글루텐"}, {es: "il latte", ko: "우유"}, {es: "le uova", ko: "달걀 (복수)"},
    {es: "il brodo", ko: "육수"}, {es: "i frutti di mare", ko: "해산물"}, {es: "l'ingrediente (m)", ko: "재료"}
  ],
  quiz: [
    {q: "'견과류 알레르기가 있어요'(남성 화자)를 이탈리아어로?", opts: ["Sono allergico alla frutta a guscio.", "Mi piace la frutta a guscio.", "Ho fame di frutta.", "Sono vegano."], a: 0, ex: "essere allergico a + 명사. 여성이면 allergica."},
    {q: "견과류 알레르기가 있다면 특히 확인해야 할 소스는?", opts: ["salsa di pomodoro", "pesto alla genovese", "aglio e olio", "burro e salvia"], a: 1, ex: "제노바식 페스토에는 보통 잣(pinoli)이 들어가요."},
    {q: "채식주의자가 리소토를 주문할 때 확인하면 좋은 질문은?", opts: ["È piccante?", "È caldo?", "Il brodo è vegetale?", "È grande?"], a: 2, ex: "리소토는 고기 육수로 끓이는 경우가 많아요."},
    {q: "'vegano'는 어떤 식단일까요?", opts: ["생선만 먹는 식단", "고기만 빼는 식단", "글루텐을 빼는 식단", "고기·생선·유제품·달걀을 모두 먹지 않는 식단"], a: 3, ex: "vegano는 동물성 식품을 전혀 먹지 않아요."},
    {q: "메뉴판의 'Allergeni'는?", opts: ["오늘의 추천", "채식 메뉴", "알레르기 유발 성분", "주방장 특선"], a: 2, ex: "EU 규정에 따라 알레르기 유발 성분 정보를 제공해야 해요."}
  ],
  poll: {q: "해외 식당에서 식단 조건을 전달할 때 가장 걱정되는 점은?", opts: ["🗣️ 말이 제대로 통할지", "🥜 숨은 재료", "🍽️ 고를 메뉴가 없을까 봐", "😓 까다로운 손님으로 보일까 봐", "👍 별로 걱정 없음"]},
  write: {prompt: "웨이터에게 식단 조건을 전달해 보세요.", pattern: "Sono ___ e sono allergico/allergica a ___.", hint: "vegetariano / vegana + alla frutta a guscio / al latte / alle uova", example: "Sono vegetariana e sono allergica alle arachidi."},
  dialog: { title: "제노바 레스토랑에서 식단 조건 전달하기", lines: [
    {who: "npc", es: "Buonasera! Siete pronti per ordinare?", ko: "안녕하세요! 주문하시겠어요?"},
    {who: "me", opts: [
      {es: "Sì, siamo pronti per il treno.", ko: "네, 기차 탈 준비 됐어요.", ok: false, why: "주문 이야기인데 엉뚱한 말이에요."},
      {es: "Sì. Il mio collega è vegetariano e io sono allergica alla frutta a guscio.", ko: "네. 제 동료는 채식주의자이고, 저는 견과류 알레르기가 있어요.", ok: true}
    ]},
    {who: "npc", es: "Nessun problema. Per il signore consiglio le trofie al pesto.", ko: "문제없어요. 동료분께는 트로피에 알 페스토를 추천해요."},
    {who: "me", opts: [
      {es: "Perfetto, due trofie al pesto!", ko: "좋아요, 트로피에 알 페스토 두 개요!", ok: false, why: "페스토에는 보통 잣이 들어가요. 나는 견과류 알레르기가 있어요."},
      {es: "Per lui va bene. Ma ci sono pinoli nel pesto? Per me è pericoloso.", ko: "동료에겐 좋아요. 그런데 페스토에 잣이 들어가나요? 저한테는 위험해요.", ok: true},
      {es: "Non mangio né pasta né pesto.", ko: "저는 파스타도 페스토도 안 먹어요.", ok: false, why: "알레르기 대상은 파스타가 아니라 견과류예요."}
    ]},
    {who: "npc", es: "Sì, il pesto ha i pinoli. Per Lei, allora, un risotto ai funghi porcini?", ko: "네, 페스토에는 잣이 들어가요. 그럼 손님께는 포르치니 버섯 리소토 어떠세요?"},
    {who: "me", opts: [
      {es: "Sì, con tanti pinoli!", ko: "네, 잣 듬뿍 넣어서요!", ok: false, why: "견과류 알레르기가 있으니 위험해요."},
      {es: "Nel risotto c'è frutta a guscio? È molto grave per me.", ko: "리소토에 견과류가 들어가나요? 저한테는 아주 심각해요.", ok: true}
    ]},
    {who: "npc", es: "No, nessuna frutta a guscio: solo funghi, burro e parmigiano.", ko: "아니요, 견과류는 전혀 없어요. 버섯, 버터, 파르미자노뿐이에요."},
    {who: "me", opts: [
      {es: "Allora aggiunga delle noci, per favore.", ko: "그럼 호두를 좀 넣어 주세요.", ok: false, why: "호두도 견과류예요."},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "아직 주문도 끝나지 않았어요."},
      {es: "Perfetto, allora il risotto per me. Può avvisare anche la cucina?", ko: "좋아요, 그럼 저는 리소토요. 주방에도 알려 주시겠어요?", ok: true}
    ]},
    {who: "npc", es: "Certo, lo dico subito allo chef.", ko: "물론이죠, 바로 셰프에게 말할게요."}
  ]}
});

/* ───────── 33. 메뉴판 해독 ───────── */
window.VAMOS.chapters.push({
  id: "decoder", part: "food", no: 33, emoji: "📜",
  ko: "메뉴판 해독", es: "Decifrare il menù", en: "Menu Decoder",
  scene: "사진 한 장 없는 이탈리아어 메뉴판을 받았어요. 요리 이름과 조리법 단어, 메뉴판 하단의 coperto·servizio 표기까지 해독해서 이탈리아 대표 요리를 골라 보는 미션입니다.",
  goals: ["이탈리아 대표 요리 이름과 특징을 알 수 있다", "alla griglia, fritto, al forno 등 조리법 단어를 해독할 수 있다", "coperto·servizio와 아페리티보 문화를 이해할 수 있다"],
  phrases: [
    {es: "spaghetti alla carbonara", ko: "카르보나라: 관찰레(염장 돼지 볼살)·달걀노른자·페코리노 치즈·후추로 만드는 로마 파스타 (원래 생크림은 넣지 않아요)", pr: "스빠게띠 알라 까르보나라", mk: "look"},
    {es: "cacio e pepe", ko: "카초 에 페페: 페코리노 로마노 치즈와 후추, 면수만으로 크림처럼 버무린 로마 파스타", pr: "까쵸 에 뻬뻬", mk: "short"},
    {es: "risotto alla milanese", ko: "리소토 알라 밀라네제: 사프란으로 노랗게 물들이고 버터·치즈로 마무리한 밀라노식 리소토", pr: "리소또 알라 밀라네제"},
    {es: "ossobuco", ko: "오소부코: 송아지 정강이를 뼈째 두툼하게 썰어 와인·채소와 푹 끓인 밀라노 요리 (리소토 알라 밀라네제와 함께 나오기도 해요)", pr: "오쏘부꼬"},
    {es: "bistecca alla fiorentina", ko: "비스테카 알라 피오렌티나: 두툼한 T본 스테이크를 숯불에 레어로 굽는 피렌체 요리. 보통 무게(100g당) 가격으로 표시돼요", pr: "비스떼까 알라 피오렌띠나"},
    {es: "pizza margherita", ko: "피자 마르게리타: 토마토·모차렐라·바질을 올린 나폴리 피자의 기본", pr: "삐짜 마르게리따"},
    {es: "arancini", ko: "아란치니: 라구·치즈 등을 넣은 쌀 주먹밥에 빵가루를 묻혀 튀긴 시칠리아 간식 (팔레르모에서는 arancine)", pr: "아란치니"},
    {es: "saltimbocca alla romana", ko: "살팀보카 알라 로마나: 얇은 송아지고기에 프로슈토와 세이지를 얹어 버터·화이트와인으로 익힌 로마 요리", pr: "살띰보까 알라 로마나"},
    {es: "tiramisù", ko: "티라미수: 에스프레소에 적신 비스킷과 마스카르포네 크림을 겹겹이 쌓고 코코아 가루를 뿌린 디저트", pr: "띠라미수"},
    {es: "panna cotta", ko: "판나 코타: 생크림을 설탕과 함께 데워 젤라틴으로 굳힌 피에몬테식 디저트", pr: "빤나 꼬따"},
    {es: "Che cos'è esattamente?", ko: "이건 정확히 뭐예요?", pr: "께 꼬제 에삭따멘떼", mk: "qa", ans: {es: "È una pasta con guanciale, uova e pecorino.", ko: "관찰레·달걀·페코리노 치즈로 만든 파스타예요."}},
    {es: "È la specialità della casa.", ko: "저희 집 대표 요리예요.", pr: "에 라 스뻬치알리따 델라 까자", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "메뉴 이름은 [재료] + [조리법·지역] 공식으로 해독하세요. pesce alla griglia(생선 석쇠구이), calamari fritti(오징어 튀김), lasagne al forno(오븐에 구운 라자냐). 'alla ~'는 '~식으로'라는 뜻이라 alla romana는 로마식, alla milanese는 밀라노식이에요."},
    {mk: "culture", ko: "메뉴판 아래쪽의 coperto는 1인당 붙는 자릿세(빵·식기 비용)로 보통 1~3유로 정도예요. servizio는 서비스료로, 일부 식당은 10~15%를 따로 붙여요. 둘 다 메뉴판에 적혀 있어야 하니 미리 확인하고, 서비스료가 포함되어 있으면 팁을 따로 낼 필요는 없어요."},
    {mk: "culture", ko: "저녁 식사 전 7시 전후에는 아페리티보(aperitivo) 시간이에요. 스프리츠(Spritz)나 네그로니 한 잔을 시키면 올리브·감자칩·작은 안주가 함께 나오는 경우가 많고, 밀라노에서는 안주를 뷔페처럼 넉넉히 차려 저녁을 대신하는 apericena도 인기예요."}
  ],
  vocab: [
    {es: "alla griglia", ko: "석쇠에 구운"}, {es: "fritto / fritta", ko: "튀긴"}, {es: "al forno", ko: "오븐에 구운"},
    {es: "arrosto", ko: "로스트한, 구운"}, {es: "in umido", ko: "스튜처럼 졸인"}, {es: "ripieno / ripiena", ko: "속을 채운"},
    {es: "crudo / cruda", ko: "날것의, 익히지 않은"}, {es: "il guanciale", ko: "관찰레 (염장 돼지 볼살)"}, {es: "il coperto", ko: "자릿세 (빵·식기 비용)"},
    {es: "il servizio", ko: "서비스료"}, {es: "lo spritz", ko: "스프리츠 (아페리티보 칵테일)"}, {es: "il contorno", ko: "곁들이 채소"}
  ],
  quiz: [
    {q: "'pesce alla griglia'는 어떤 요리일까요?", opts: ["생선 수프", "생선 석쇠구이", "생선 튀김", "생선회"], a: 1, ex: "alla griglia = 석쇠(그릴)에 구운."},
    {q: "로마식 카르보나라에 전통적으로 들어가지 않는 재료는?", opts: ["guanciale", "uova", "panna (생크림)", "pecorino"], a: 2, ex: "전통 카르보나라는 생크림 없이 달걀과 치즈로 크림 같은 소스를 만들어요."},
    {q: "메뉴판 하단의 'coperto'는?", opts: ["오늘의 디저트", "포장 요금", "주방장 추천", "1인당 자릿세 (빵·식기 비용)"], a: 3, ex: "coperto는 1인당 붙는 기본 요금이에요. 서비스료(servizio)와는 달라요."},
    {q: "risotto alla milanese를 노랗게 만드는 재료는?", opts: ["zafferano (사프란)", "curcuma (강황)", "uova (달걀)", "limone (레몬)"], a: 0, ex: "사프란이 밀라노식 리소토의 상징이에요."},
    {q: "저녁 식사 전 가볍게 한잔하며 안주를 곁들이는 이탈리아 문화는?", opts: ["la siesta", "l'aperitivo", "il digestivo", "la colazione"], a: 1, ex: "aperitivo = 식욕을 돋우는 식전 한잔. digestivo는 식후주예요."}
  ],
  poll: {q: "이탈리아에서 가장 먼저 먹어 보고 싶은 요리는?", opts: ["🍝 카르보나라", "🍕 피자 마르게리타", "🥩 비스테카 알라 피오렌티나", "🍚 리소토 알라 밀라네제", "🍰 티라미수"]},
  write: {prompt: "메뉴에 대해 웨이터에게 물어보세요.", pattern: "Scusi, che cos'è ___? È ___?", hint: "요리 이름 + piccante / fritto / al forno / con carne", example: "Scusi, che cos'è il saltimbocca? È con carne?"},
  dialog: { title: "피렌체 트라토리아에서 낯선 메뉴판 해독하기", lines: [
    {who: "npc", es: "Ecco il menù. Oggi abbiamo anche la bistecca alla fiorentina.", ko: "메뉴판입니다. 오늘은 비스테카 알라 피오렌티나도 있어요."},
    {who: "me", opts: [
      {es: "Sono allergico al menù.", ko: "저는 메뉴판 알레르기가 있어요.", ok: false, why: "말이 되지 않아요. 모르는 요리를 물어보세요."},
      {es: "Scusi, che cos'è esattamente la bistecca alla fiorentina?", ko: "실례지만, 비스테카 알라 피오렌티나가 정확히 뭐예요?", ok: true}
    ]},
    {who: "npc", es: "È una bistecca di manzo molto alta, cotta alla brace. Si vende a peso, circa sei euro all'etto.", ko: "아주 두툼한 소고기 스테이크를 숯불에 구운 거예요. 무게로 파는데, 100g당 약 6유로예요."},
    {who: "me", opts: [
      {es: "Allora ne prendo un etto.", ko: "그럼 100g만 주세요.", ok: false, why: "피오렌티나는 뼈째 두툼하게 잘라 1kg 안팎으로 나오는 요리라 100g만 주문할 수 없어요."},
      {es: "È per due persone? E di solito com'è la cottura?", ko: "두 명이 먹을 양인가요? 보통 굽기는 어떻게 하나요?", ok: true},
      {es: "Che cos'è il menù?", ko: "메뉴판이 뭐예요?", ok: false, why: "이미 메뉴판을 받았어요."}
    ]},
    {who: "npc", es: "Sì, è perfetta per due. Di solito si serve al sangue.", ko: "네, 두 분이 드시기 딱 좋아요. 보통 레어로 나가요."},
    {who: "me", opts: [
      {es: "Va bene, la prendiamo. E il coperto è compreso?", ko: "좋아요, 그걸로 할게요. 그런데 자릿세는 포함인가요?", ok: true},
      {es: "Al sangue? Chiamate un'ambulanza!", ko: "피라고요? 구급차 불러 주세요!", ok: false, why: "al sangue는 스테이크 굽기 '레어'라는 뜻이에요."}
    ]},
    {who: "npc", es: "Il coperto è di due euro a persona. Il servizio invece è già incluso.", ko: "자릿세는 1인당 2유로예요. 서비스료는 이미 포함되어 있어요."},
    {who: "me", opts: [
      {es: "Allora devo lasciare il venti per cento di mancia.", ko: "그럼 20% 팁을 꼭 내야겠네요.", ok: false, why: "서비스료가 포함되어 있으니 팁은 의무가 아니에요."},
      {es: "Ho perso il passaporto.", ko: "여권을 잃어버렸어요.", ok: false, why: "대화와 상관없는 말이에요."},
      {es: "Perfetto, grazie della spiegazione! E per dolce, un tiramisù.", ko: "좋아요, 설명 감사해요! 디저트는 티라미수로요.", ok: true}
    ]},
    {who: "npc", es: "Ottima scelta! Il nostro tiramisù è la specialità della casa.", ko: "탁월한 선택이에요! 저희 티라미수가 대표 메뉴거든요."}
  ]}
});
