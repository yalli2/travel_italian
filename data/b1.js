window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 8. Trasporti ───────── */
window.VAMOS.chapters.push({
  id: 'transport', part: 'practical', no: 8, emoji: '🚆',
  ko: '교통', es: 'Trasporti', en: 'Transport',
  widget: 'timetable',
  scene: '로마 테르미니역에 도착했습니다. 오늘 오후 나폴리행 기차표를 사고, 승강장과 출발 시간을 확인해 무사히 탑승하는 것이 미션입니다.',
  goals: ['목적지·시간을 말하며 표 구입하기', '승강장·출발 시간·지연 여부 묻기', '버스·택시에서 필요한 표현 쓰기'],
  phrases: [
    {es: 'Un biglietto per Napoli, per favore.', ko: '나폴리행 표 한 장 주세요.', pr: '운 빌리엣또 뻬르 나뽈리, 뻬르 파보레', mk: 'short'},
    {es: 'A che ora parte il prossimo treno?', ko: '다음 기차는 몇 시에 출발해요?', pr: '아 께 오라 빠르떼 일 쁘롯씨모 뜨레노', mk: 'qa', ans: {es: 'Parte alle tre e mezza.', ko: '3시 반에 출발해요.'}},
    {es: 'Da quale binario parte?', ko: '몇 번 승강장에서 출발해요?', pr: '다 꽐레 비나리오 빠르떼', mk: 'qa', ans: {es: 'Dal binario quattro.', ko: '4번 승강장이요.'}},
    {es: 'Andata e ritorno, per favore.', ko: '왕복으로 주세요.', pr: '안다따 에 리또르노, 뻬르 파보레'},
    {es: 'Quanto dura il viaggio?', ko: '가는 데 얼마나 걸려요?', pr: '꽌또 두라 일 비아조'},
    {es: 'Questo autobus va in centro?', ko: '이 버스 시내 가나요?', pr: '꾸에스또 아우또부스 바 인 첸뜨로'},
    {es: 'A questo indirizzo, per favore.', ko: '이 주소로 가 주세요. (택시)', pr: '아 꾸에스또 인디릿쪼, 뻬르 파보레', mk: 'short'},
    {es: 'Si fermi qui, per favore.', ko: '여기 세워 주세요.', pr: '시 페르미 뀌, 뻬르 파보레'},
    {es: 'Arrivi / Partenze', ko: '도착 / 출발 (전광판)', pr: '아리비 / 빠르뗀쩨', mk: 'look'},
    {es: 'Convalidare il biglietto', ko: '표를 개찰기에 찍으세요', pr: '꼰발리다레 일 빌리엣또', mk: 'look'},
    {es: 'Il treno è in ritardo di dieci minuti.', ko: '기차가 10분 지연되고 있습니다.', pr: '일 뜨레노 에 인 리따르도 디 디에치 미누띠', mk: 'listen'},
    {es: 'È tutto esaurito.', ko: '매진입니다.', pr: '에 뚯또 에자우리또', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '표는 il biglietto, "편도"는 solo andata, "왕복"은 andata e ritorno예요. 이 두 표현만 알면 매표소 대화의 절반이 끝납니다. 승강장은 binario라고 해요.'},
    {mk: 'culture', ko: '지역 열차(Regionale) 종이표는 시간이 지정되지 않은 경우가 있어, 타기 전에 승강장의 개찰기에 꼭 찍어야(convalidare) 해요. 안 찍으면 벌금을 낼 수 있어요. 좌석·시간이 지정된 고속열차(Frecciarossa, Italo) 표는 개찰이 필요 없습니다.'},
    {mk: 'culture', ko: '시내버스표는 보통 차 안이 아니라 담배 가게(tabaccheria, 파란 T 간판)나 신문 가판대, 역 자판기에서 미리 사요. 대도시에서는 비접촉 카드로 바로 찍고 타는 방식도 늘고 있어요.'}
  ],
  vocab: [
    {es: 'il biglietto', ko: '표'}, {es: 'il binario', ko: '승강장·선로'}, {es: 'la biglietteria', ko: '매표소'},
    {es: "l'orario", ko: '시간표'}, {es: 'la stazione', ko: '역'}, {es: 'la fermata', ko: '정류장'},
    {es: 'il posto', ko: '좌석'}, {es: 'la valigia', ko: '여행 가방'}, {es: 'il ritardo', ko: '지연'},
    {es: "l'aeroporto", ko: '공항'}, {es: 'la coincidenza', ko: '환승 연결편'}
  ],
  quiz: [
    {q: '"왕복표"를 이탈리아어로?', opts: ['biglietto di sola andata', 'biglietto di andata e ritorno', 'biglietto di partenza', 'biglietto di arrivo'], a: 1, ex: 'andata(가는 것) + ritorno(돌아오는 것) = 왕복'},
    {q: '전광판의 "Partenze"는?', opts: ['도착', '환승', '출발', '취소'], a: 2, ex: 'partire(출발하다)에서 온 말이에요. 도착은 Arrivi.'},
    {q: '"Da quale binario parte?"에 알맞은 대답은?', opts: ['Alle cinque.', 'Venti euro.', 'Due ore.', 'Dal binario sette.'], a: 3, ex: 'binario = 승강장. 승강장 번호로 답해요.'},
    {q: '택시에서 "여기 세워 주세요"는?', opts: ['Si fermi qui, per favore.', 'Vada dritto, per favore.', 'Più veloce, per favore.', 'Apra la porta.'], a: 0, ex: 'fermarsi(멈추다)의 존칭 명령형 si fermi를 써요.'},
    {q: '지역 열차 종이표를 타기 전에 개찰기에 찍는 것을 뭐라고 할까?', opts: ['prenotare', 'convalidare', 'cancellare', 'pagare'], a: 1, ex: 'convalidare il biglietto = 표를 개찰하다. 깜빡하면 벌금을 낼 수 있어요.'}
  ],
  poll: {q: '이탈리아 여행에서 도시 간 이동, 어떤 수단을 가장 선호하세요?', opts: ['🚄 고속열차', '🚌 장거리 버스', '✈️ 국내선 비행기', '🚗 렌터카', '⛴️ 페리·배']},
  write: {prompt: '가고 싶은 도시와 원하는 조건을 넣어 표를 사는 문장을 만들어 보세요.', pattern: 'Un biglietto di ___ per ___, per favore.', hint: 'sola andata / andata e ritorno + 도시 이름', example: 'Un biglietto di andata e ritorno per Pisa, per favore.'},
  dialog: { title: '테르미니역 매표소에서 나폴리행 표 사기', lines: [
    {who: 'npc', es: 'Buongiorno. Dove deve andare?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'Sto bene, grazie.', ko: '잘 지내요, 고마워요.', ok: false, why: '안부가 아니라 목적지를 물었어요.'},
      {es: 'A Napoli. Un biglietto, per favore.', ko: '나폴리요. 표 한 장 주세요.', ok: true},
      {es: 'Sono le due.', ko: '두 시예요.', ok: false, why: '시간이 아니라 행선지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Solo andata o andata e ritorno?', ko: '편도요, 왕복이요?'},
    {who: 'me', opts: [
      {es: 'Andata e ritorno, per favore. Torno stasera.', ko: '왕복이요. 오늘 밤에 돌아와요.', ok: true},
      {es: 'Al binario, per favore.', ko: '승강장으로요.', ok: false, why: '편도/왕복 중 하나를 골라야 해요.'}
    ]},
    {who: 'npc', es: 'Benissimo. Sono cinquanta euro. Il treno parte alle tre e dieci.', ko: '좋아요. 50유로입니다. 기차는 3시 10분에 출발해요.'},
    {who: 'me', opts: [
      {es: 'Quanti anni ha?', ko: '몇 살이세요?', ok: false, why: '상황과 무관한 질문이에요.'},
      {es: 'Non mi piace il treno.', ko: '저는 기차가 싫어요.', ok: false, why: '표를 사는 중이니 승강장을 확인해야죠.'},
      {es: 'Va bene. Da quale binario parte?', ko: '좋아요. 몇 번 승강장에서 출발해요?', ok: true}
    ]},
    {who: 'npc', es: 'Dal binario cinque. Comunque controlli il tabellone delle partenze.', ko: '5번 승강장이요. 그래도 출발 전광판을 한 번 확인하세요.'},
    {who: 'me', opts: [
      {es: 'Grazie mille. Arrivederci!', ko: '정말 감사합니다. 안녕히 계세요!', ok: true},
      {es: 'Scusi, non ho fame.', ko: '미안해요, 배 안 고파요.', ok: false, why: '감사 인사로 마무리하면 돼요.'}
    ]}
  ]}
});

/* ───────── 9. Alla frontiera ───────── */
window.VAMOS.chapters.push({
  id: 'border', part: 'practical', no: 9, emoji: '🛂',
  ko: '입국 심사', es: 'Alla frontiera', en: 'Border Crossing',
  scene: '로마 피우미치노 공항에 막 착륙했습니다. 입국 심사관의 질문에 차분히 답하고, 세관까지 통과하는 것이 미션입니다.',
  goals: ['방문 목적·체류 기간 말하기', '숙소·동행 여부에 답하기', '세관에서 신고할 물건 유무 말하기'],
  phrases: [
    {es: 'Passaporto, per favore.', ko: '여권 주세요.', pr: '빳싸뽀르또, 뻬르 파보레', mk: 'listen'},
    {es: 'Qual è il motivo del viaggio?', ko: '여행 목적이 무엇입니까?', pr: '꽐 에 일 모띠보 델 비아조', mk: 'qa', ans: {es: 'Sono qui per turismo.', ko: '관광하러 왔습니다.'}},
    {es: 'Quanto tempo si ferma?', ko: '얼마나 머무르실 예정입니까?', pr: '꽌또 뗌뽀 시 페르마', mk: 'qa', ans: {es: 'Due settimane.', ko: '2주요.'}},
    {es: 'Sono in vacanza.', ko: '휴가 중이에요.', pr: '소노 인 바깐짜', mk: 'short'},
    {es: 'Sono qui per lavoro.', ko: '출장으로 왔어요.', pr: '소노 뀌 뻬르 라보로'},
    {es: "Alloggio all'Hotel Sole.", ko: '솔레 호텔에 묵어요.', pr: '알롯조 알로뗄 솔레'},
    {es: 'Viaggio da solo. / Viaggio da sola.', ko: '혼자 여행해요. (남/여)', pr: '비아조 다 솔로 / 비아조 다 솔라'},
    {es: 'Viaggio con la mia famiglia.', ko: '가족과 함께 여행해요.', pr: '비아조 꼰 라 미아 파밀리아'},
    {es: 'Non ho niente da dichiarare.', ko: '신고할 물건이 없습니다.', pr: '논 오 니엔떼 다 디끼아라레', mk: 'short'},
    {es: 'È per uso personale.', ko: '개인 용도예요.', pr: '에 뻬르 우조 뻬르소날레'},
    {es: 'Dogana', ko: '세관', pr: '도가나', mk: 'look'},
    {es: 'Controllo passaporti', ko: '출입국 심사', pr: '꼰뜨롤로 빳싸뽀르띠', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '심사관은 대부분 존칭 Lei로 말해서 동사가 3인칭 단수로 나와요: si ferma(당신이 머무르다), alloggia(당신이 묵다). 3인칭 동사가 들리면 바로 나에 대한 질문이에요.'},
    {mk: 'culture', ko: '이탈리아는 솅겐 지역에 속해, 한국 여권 소지자는 관광 목적이면 180일 중 90일까지 비자 없이 머물 수 있어요. 귀국 항공권이나 숙소 예약을 물을 수 있으니 휴대폰에 바로 열 수 있게 준비하고, 입국 제도는 바뀔 수 있으니 출발 전에 최신 정보를 확인하세요.'}
  ],
  vocab: [
    {es: 'il passaporto', ko: '여권'}, {es: 'il visto', ko: '비자'}, {es: 'la dogana', ko: '세관'},
    {es: 'il bagaglio', ko: '수하물'}, {es: 'il modulo', ko: '서식·신고서'}, {es: 'la frontiera', ko: '국경'},
    {es: 'il motivo', ko: '목적·이유'}, {es: 'il soggiorno', ko: '체류'}, {es: 'il volo', ko: '항공편'},
    {es: "l'uscita", ko: '출구·게이트'}
  ],
  quiz: [
    {q: '"Qual è il motivo del viaggio?"에 맞는 대답은?', opts: ['In albergo.', 'Dieci giorni.', 'Sono qui per turismo.', 'Con mia moglie.'], a: 2, ex: 'motivo = 목적. 관광/출장 등으로 답해요.'},
    {q: '"신고할 물건이 없습니다"는?', opts: ['Non ho niente da dichiarare.', 'Non ho il passaporto.', 'Non parlo italiano.', 'Non ho la valigia.'], a: 0, ex: 'dichiarare = 신고하다'},
    {q: '여자 혼자 여행할 때 맞는 표현은?', opts: ['Viaggio da solo.', 'Viaggio da sola.', 'Viaggio da soli.', 'Viaggio da sole.'], a: 1, ex: '형용사 solo는 말하는 사람의 성에 맞춰 sola가 돼요.'},
    {q: '"Dogana" 표지판은 무엇을 뜻할까요?', opts: ['환전소', '출구', '수하물 찾는 곳', '세관'], a: 3, ex: 'dogana = 세관'},
    {q: '"Quanto tempo si ferma?"에서 묻는 것은?', opts: ['체류 기간', '숙소', '여행 비용', '직업'], a: 0, ex: 'quanto tempo = 얼마 동안'}
  ],
  poll: {q: '입국 심사대 앞, 가장 긴장되는 순간은?', opts: ['😰 질문을 못 알아들을 때', '📄 서류를 찾을 때', '🧳 세관 검사', '⏳ 긴 줄', '😎 전혀 긴장 안 돼요']},
  write: {prompt: '자신의 실제(또는 꿈의) 여행에 맞게 방문 목적과 기간을 한 문장으로 말해 보세요.', pattern: 'Sono qui per ___ e resto ___.', hint: 'turismo / lavoro / studio + 기간(una settimana, dieci giorni…)', example: 'Sono qui per turismo e resto dieci giorni.'},
  dialog: { title: '피우미치노 공항 입국 심사', lines: [
    {who: 'npc', es: 'Buongiorno. Passaporto, per favore.', ko: '안녕하세요. 여권 주세요.'},
    {who: 'me', opts: [
      {es: 'No, grazie.', ko: '아니요, 괜찮아요.', ok: false, why: '여권은 거절할 수 없어요!'},
      {es: 'Buongiorno. Ecco a Lei.', ko: '안녕하세요. 여기 있습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Qual è il motivo del viaggio?', ko: '방문 목적이 무엇입니까?'},
    {who: 'me', opts: [
      {es: 'Mi chiamo Minsu.', ko: '제 이름은 민수예요.', ok: false, why: '이름이 아니라 목적을 물었어요.'},
      {es: 'In aereo.', ko: '비행기로요.', ok: false, why: '교통수단이 아니라 방문 목적을 답해야 해요.'},
      {es: 'Sono qui per turismo.', ko: '관광하러 왔습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Quanto tempo si ferma in Italia?', ko: '이탈리아에 얼마나 머무르실 건가요?'},
    {who: 'me', opts: [
      {es: 'Due settimane. Torno a Seul il venti.', ko: '2주요. 20일에 서울로 돌아가요.', ok: true},
      {es: "Ho trent'anni.", ko: '서른 살이에요.', ok: false, why: '나이가 아니라 체류 기간을 물었어요.'}
    ]},
    {who: 'npc', es: 'Dove alloggia?', ko: '어디에 묵으세요?'},
    {who: 'me', opts: [
      {es: 'Mi piace molto.', ko: '아주 좋아요.', ok: false, why: '숙소 이름이나 주소를 말해야 해요.'},
      {es: "All'Hotel Roma, in centro.", ko: '시내에 있는 호텔 로마요.', ok: true}
    ]},
    {who: 'npc', es: 'Perfetto. Benvenuto in Italia.', ko: '좋습니다. 이탈리아에 오신 것을 환영합니다.'}
  ]}
});

/* ───────── 10. Indicazioni ───────── */
window.VAMOS.chapters.push({
  id: 'directions', part: 'practical', no: 10, emoji: '🧭',
  ko: '길 찾기', es: 'Indicazioni', en: 'Directions',
  widget: 'map',
  scene: '베네치아의 미로 같은 골목에서 휴대폰 배터리가 꺼졌어요! 현지인에게 길을 묻고, 들은 설명대로 산 마르코 광장까지 찾아가는 것이 미션입니다.',
  goals: ["장소 위치 묻기 (Dov'è…?)", '방향 지시(직진·좌회전·우회전) 알아듣기', '거리·소요 시간 묻기'],
  phrases: [
    {es: "Scusi, dov'è piazza San Marco?", ko: '실례합니다, 산 마르코 광장이 어디예요?', pr: '스꾸지, 도베 삐앗짜 산 마르꼬', mk: 'qa', ans: {es: 'È vicino, a dieci minuti a piedi.', ko: '가까워요, 걸어서 10분이에요.'}},
    {es: 'Come arrivo alla stazione?', ko: '역에 어떻게 가요?', pr: '꼬메 아리보 알라 스따찌오네'},
    {es: 'È lontano?', ko: '멀어요?', pr: '에 론따노', mk: 'short'},
    {es: 'Ci si arriva a piedi?', ko: '걸어서 갈 수 있어요?', pr: '치 시 아리바 아 삐에디'},
    {es: 'Me lo può mostrare sulla mappa?', ko: '지도에서 보여 주실 수 있어요?', pr: '메 로 뿌오 모스뜨라레 술라 맙빠', mk: 'short'},
    {es: 'Vada sempre dritto.', ko: '쭉 직진하세요.', pr: '바다 셈쁘레 드릿또', mk: 'listen'},
    {es: 'Giri a sinistra.', ko: '왼쪽으로 도세요.', pr: '지리 아 시니스뜨라', mk: 'listen'},
    {es: 'Giri a destra.', ko: '오른쪽으로 도세요.', pr: '지리 아 데스뜨라', mk: 'listen'},
    {es: "È all'angolo.", ko: '모퉁이에 있어요.', pr: '에 알랑골로'},
    {es: 'È di fronte alla banca.', ko: '은행 맞은편에 있어요.', pr: '에 디 프론떼 알라 방까'},
    {es: 'Attraversi il ponte.', ko: '다리를 건너세요.', pr: '앗뜨라베르시 일 뽄떼'},
    {es: 'Via / Piazza / Calle', ko: '거리 / 광장 / 골목(베네치아) (표지판)', pr: '비아 / 삐앗짜 / 깔레', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: 'destra(오른쪽)와 dritto(곧장)는 헷갈리기 쉬워요. a destra·a sinistra처럼 a가 붙으면 방향, sempre dritto는 "쭉 직진"입니다. 길 안내는 대부분 존칭 명령형(vada, giri, prenda, attraversi)으로 들려요.'},
    {mk: 'culture', ko: '베네치아에서는 골목을 via 대신 calle, 광장은 campo라고 불러요. piazza라는 이름은 산 마르코 광장에만 붙어요. 건물 벽의 노란 안내판 "Per Rialto", "Per S. Marco"를 따라가면 길을 잃어도 금방 찾을 수 있어요.'}
  ],
  vocab: [
    {es: 'la via', ko: '거리'}, {es: "l'angolo", ko: '모퉁이'}, {es: 'il semaforo', ko: '신호등'},
    {es: 'la piazza', ko: '광장'}, {es: "l'incrocio", ko: '교차로'}, {es: "l'isolato", ko: '블록'},
    {es: 'il vicolo', ko: '골목'}, {es: 'la mappa', ko: '지도'}, {es: 'il ponte', ko: '다리'},
    {es: 'il nord', ko: '북쪽'}, {es: 'il sud', ko: '남쪽'}
  ],
  quiz: [
    {q: '"Giri a sinistra."의 뜻은?', opts: ['오른쪽으로 도세요', '직진하세요', '왼쪽으로 도세요', '돌아가세요'], a: 2, ex: 'sinistra = 왼쪽'},
    {q: '"걸어서 갈 수 있어요?"는?', opts: ['È lontano?', 'Ci si arriva a piedi?', "Dov'è?", 'Quanto costa?'], a: 1, ex: 'a piedi = 걸어서'},
    {q: '"di fronte a"의 뜻은?', opts: ['~옆에', '~뒤에', '~안에', '~맞은편에'], a: 3, ex: 'di fronte alla banca = 은행 맞은편'},
    {q: '"Vada sempre dritto."를 들었다면?', opts: ['쭉 직진한다', '멈춘다', '오른쪽으로 돈다', '길을 건넌다'], a: 0, ex: 'dritto = 곧장, 똑바로'},
    {q: '베네치아에서 좁은 골목길을 부르는 말은?', opts: ['la piazza', 'il campo', 'la calle', 'il ponte'], a: 2, ex: '베네치아에서는 골목이 calle, 광장이 campo예요.'}
  ],
  poll: {q: '처음 가는 도시에서 길을 찾을 때 나는?', opts: ['📱 무조건 지도 앱', '🙋 현지인에게 묻기', '🗺️ 종이 지도', '🚶 일단 걷고 본다', '🚕 택시 탄다']},
  write: {prompt: '가고 싶은 장소를 넣어 길을 묻는 문장을 만들어 보세요.', pattern: "Scusi, dov'è ___?", hint: 'il museo, la stazione, la farmacia, il Ponte di Rialto… 등', example: "Scusi, dov'è il Ponte di Rialto?"},
  dialog: { title: '베네치아 골목에서 산 마르코 광장 가는 길 묻기', lines: [
    {who: 'me', opts: [
      {es: "Scusi, dov'è piazza San Marco?", ko: '실례합니다, 산 마르코 광장이 어디예요?', ok: true},
      {es: 'Arrivederci! San Marco?', ko: '안녕히 가세요! 산 마르코?', ok: false, why: '대화를 시작할 때는 Scusi(실례합니다)가 자연스러워요.'}
    ]},
    {who: 'npc', es: 'San Marco… È vicino. Vada sempre dritto per questa calle.', ko: '산 마르코라… 가까워요. 이 골목으로 쭉 직진하세요.'},
    {who: 'me', opts: [
      {es: 'Mi piace il calcio.', ko: '저는 축구를 좋아해요.', ok: false, why: '길 안내 중이에요. 거리를 묻는 게 자연스러워요.'},
      {es: 'Fa caldo.', ko: '날씨가 덥네요.', ok: false, why: '설명을 더 듣기 위한 질문이 필요해요.'},
      {es: 'Va bene. È lontano?', ko: '네. 멀어요?', ok: true}
    ]},
    {who: 'npc', es: 'No, sono cinque minuti a piedi. Dopo il ponte, giri a destra.', ko: '아니요, 걸어서 5분이에요. 다리를 지나서 오른쪽으로 도세요.'},
    {who: 'me', opts: [
      {es: 'Dopo il ponte, a destra?', ko: '다리 지나서 오른쪽이요?', ok: true},
      {es: 'Dopo il ponte, a sinistra? Grazie.', ko: '다리 지나서 왼쪽이요? 감사해요.', ok: false, why: 'destra는 오른쪽이에요. 잘못 알아들었네요.'}
    ]},
    {who: 'npc', es: 'Esatto. Poi segua i cartelli gialli "Per S. Marco". Non può sbagliare.', ko: '맞아요. 그다음엔 노란 "Per S. Marco" 안내판을 따라가세요. 헤맬 수가 없어요.'},
    {who: 'me', opts: [
      {es: 'Mi dispiace molto.', ko: '정말 죄송합니다.', ok: false, why: '사과할 상황이 아니라 감사할 상황이에요.'},
      {es: 'Grazie mille, è molto gentile!', ko: '정말 감사합니다, 친절하시네요!', ok: true}
    ]}
  ]}
});

/* ───────── 11. Alloggio ───────── */
window.VAMOS.chapters.push({
  id: 'accommodation', part: 'practical', no: 11, emoji: '🏨',
  ko: '숙소', es: 'Alloggio', en: 'Accommodation',
  scene: '밀라노의 작은 호텔에 밤늦게 도착했습니다. 예약을 확인해 체크인하고, 방에 문제가 생기면 요청하고, 다음 날 체크아웃까지 마치는 것이 미션입니다.',
  goals: ['예약 확인·체크인 하기', '방 조건·편의시설 묻고 요청하기', '불편 사항 말하고 체크아웃하기'],
  phrases: [
    {es: 'Ho una prenotazione a nome Kim.', ko: '김(Kim) 이름으로 예약했어요.', pr: '오 우나 쁘레노따찌오네 아 노메 김', mk: 'short'},
    {es: 'Avete una camera libera?', ko: '빈방 있어요?', pr: '아베떼 우나 까메라 리베라', mk: 'qa', ans: {es: 'Sì, per quante notti?', ko: '네, 몇 박 하실 건가요?'}},
    {es: 'Una camera matrimoniale per due notti.', ko: '더블룸 2박이요.', pr: '우나 까메라 마뜨리모니알레 뻬르 두에 놋띠'},
    {es: 'Quanto costa a notte?', ko: '1박에 얼마예요?', pr: '꽌또 꼬스따 아 놋떼'},
    {es: 'La colazione è inclusa?', ko: '조식 포함인가요?', pr: '라 꼴라찌오네 에 인끌루자', mk: 'qa', ans: {es: 'Sì, dalle sette alle dieci.', ko: '네, 7시부터 10시까지예요.'}},
    {es: 'Qual è la password del wi-fi?', ko: '와이파이 비밀번호가 뭐예요?', pr: '꽐 에 라 빠스워드 델 와이파이'},
    {es: 'Posso lasciare la valigia qui?', ko: '여기에 가방 맡겨도 돼요?', pr: '뽓쏘 라샤레 라 발리자 뀌'},
    {es: "L'aria condizionata non funziona.", ko: '에어컨이 작동하지 않아요.', pr: '라리아 꼰디찌오나따 논 푼찌오나'},
    {es: "Non c'è acqua calda.", ko: '뜨거운 물이 안 나와요.', pr: '논 체 악꽈 깔다'},
    {es: 'Entro che ora devo lasciare la camera?', ko: '몇 시까지 방을 비워야 해요?', pr: '엔뜨로 께 오라 데보 라샤레 라 까메라'},
    {es: 'Completo', ko: '만실', pr: '꼼쁠레또', mk: 'look'},
    {es: 'Firmi qui, per favore.', ko: '여기에 서명해 주세요.', pr: '피르미 뀌, 뻬르 파보레', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"1인실"은 camera singola, "더블룸(큰 침대 하나)"은 camera matrimoniale, "트윈"은 camera doppia con due letti라고 요청하면 정확해요. funzionare(작동하다)는 고장 신고에 두루 쓸 수 있어요: La doccia non funziona.'},
    {mk: 'culture', ko: '이탈리아에는 호텔 외에도 B&B, 농가 민박 agriturismo, 소규모 pensione가 있어요. 체크인 때 여권을 보여 달라고 하는 건 법적 등록 절차이고, 많은 도시에서 1박당 관광세(tassa di soggiorno)를 숙소에서 따로 받아요.'},
    {mk: 'culture', ko: '이탈리아 수도꼭지의 C는 caldo(뜨거운 물), F는 freddo(찬물)예요. C를 cold로 착각하지 마세요!'}
  ],
  vocab: [
    {es: 'la camera', ko: '방'}, {es: 'la prenotazione', ko: '예약'}, {es: 'la chiave', ko: '열쇠'},
    {es: 'la reception', ko: '프런트'}, {es: 'la colazione', ko: '아침 식사'}, {es: "l'asciugamano", ko: '수건'},
    {es: 'il letto', ko: '침대'}, {es: 'la doccia', ko: '샤워기'}, {es: "l'ascensore", ko: '엘리베이터'},
    {es: 'il cuscino', ko: '베개'}, {es: 'la ricevuta', ko: '영수증'}
  ],
  quiz: [
    {q: '"Ho una prenotazione."의 뜻은?', opts: ['방이 있나요?', '예약했어요.', '취소하고 싶어요.', '열쇠를 잃어버렸어요.'], a: 1, ex: 'prenotazione = 예약'},
    {q: '"조식 포함인가요?"는?', opts: ["Dov'è la colazione?", "C'è l'ascensore?", 'La colazione è inclusa?', 'Avete asciugamani?'], a: 2, ex: 'incluso/inclusa = 포함된'},
    {q: '이탈리아 수도꼭지의 "C"는 무엇일까요?', opts: ['caldo (뜨거운 물)', 'cold (찬물)', 'chiuso (닫힘)', 'cucina (부엌)'], a: 0, ex: 'C = caldo, F = freddo'},
    {q: '"L\'aria condizionata non funziona."는 어떤 상황?', opts: ['와이파이가 안 돼요', '물이 안 나와요', '방이 시끄러워요', '에어컨이 고장 났어요'], a: 3, ex: 'non funziona = 작동하지 않는다'},
    {q: '많은 이탈리아 도시에서 숙박할 때 1박당 따로 내는 세금은?', opts: ['IVA', 'tassa di soggiorno', 'coperto', 'mancia'], a: 1, ex: 'tassa di soggiorno = 관광세(숙박세). 도시·숙소 등급마다 금액이 달라요.'}
  ],
  poll: {q: '여행 숙소를 고를 때 가장 중요한 기준은?', opts: ['📍 위치', '💶 가격', '🧼 청결', '🍳 조식', '📶 와이파이', '⭐ 후기 평점']},
  write: {prompt: '호텔 프런트에 요청하는 문장을 만들어 보세요.', pattern: 'Mi può dare ___, per favore?', hint: 'un altro asciugamano, un altro cuscino, la chiave, la ricevuta…', example: 'Mi può dare un altro asciugamano, per favore?'},
  dialog: { title: '밀라노 호텔 체크인', lines: [
    {who: 'npc', es: 'Buonasera. Come posso aiutarla?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Buonasera. Ho una prenotazione a nome Lee.', ko: '안녕하세요. 이(Lee) 이름으로 예약했어요.', ok: true},
      {es: 'Vorrei un cappuccino.', ko: '카푸치노 주세요.', ok: false, why: '여기는 바가 아니라 호텔 프런트예요.'}
    ]},
    {who: 'npc', es: 'Sì, eccola. Una matrimoniale, tre notti. Mi dà il passaporto?', ko: '네, 여기 있네요. 더블룸 3박이요. 여권 주시겠어요?'},
    {who: 'me', opts: [
      {es: 'Non lo so.', ko: '모르겠어요.', ok: false, why: '체크인에는 여권 제시가 필요해요.'},
      {es: 'Certo, ecco. La colazione è inclusa?', ko: '물론이죠, 여기요. 조식 포함인가요?', ok: true},
      {es: 'Due notti, per favore.', ko: '2박이요.', ok: false, why: '이미 3박으로 예약되어 있고, 여권을 달라고 했어요.'}
    ]},
    {who: 'npc', es: 'Sì, dalle sette alle dieci e mezza, al primo piano.', ko: '네, 7시부터 10시 반까지, 1층(한국식 2층)에서요.'},
    {who: 'me', opts: [
      {es: 'Benissimo. E qual è la password del wi-fi?', ko: '좋아요. 와이파이 비밀번호는요?', ok: true},
      {es: "Dov'è il Duomo?", ko: '두오모 성당은 어디예요?', ok: false, why: '틀린 말은 아니지만, 체크인 흐름에 맞는 질문이 아니에요.'}
    ]},
    {who: 'npc', es: 'È sul cartoncino, con la chiave. Camera 305. Buon riposo!', ko: '열쇠와 함께 드린 카드에 있어요. 305호입니다. 편히 쉬세요!'},
    {who: 'me', opts: [
      {es: 'Buon appetito!', ko: '맛있게 드세요!', ok: false, why: '식사 인사예요. 감사 인사가 맞아요.'},
      {es: 'Grazie, buonanotte!', ko: '감사합니다, 안녕히 주무세요!', ok: true}
    ]}
  ]}
});

/* ───────── 12. Fare acquisti ───────── */
window.VAMOS.chapters.push({
  id: 'shopping', part: 'practical', no: 12, emoji: '🛍️',
  ko: '쇼핑', es: 'Fare acquisti', en: 'Shopping',
  widget: 'price',
  scene: '피렌체 산 로렌초의 가죽 시장과 옷가게를 돌아봅니다. 가격을 묻고, 옷을 입어 보고, 시장에서는 살짝 흥정까지 해서 기념품을 사는 것이 미션입니다.',
  goals: ['가격 묻고 숫자 알아듣기', '사이즈·색상 말하고 입어 보기', '결제 수단 묻고 흥정하기'],
  phrases: [
    {es: 'Quanto costa questo?', ko: '이거 얼마예요?', pr: '꽌또 꼬스따 꾸에스또', mk: 'short'},
    {es: 'Sto solo guardando, grazie.', ko: '그냥 구경하는 중이에요, 고마워요.', pr: '스또 솔로 과르단도, 그라찌에'},
    {es: 'Posso provarlo?', ko: '입어 봐도 돼요?', pr: '뽓쏘 쁘로바를로', mk: 'qa', ans: {es: 'Sì, i camerini sono in fondo.', ko: '네, 탈의실은 안쪽에 있어요.'}},
    {es: "Ce l'ha in un'altra taglia?", ko: '다른 사이즈 있어요?', pr: '체 라 인 우날뜨라 딸리아'},
    {es: "Ce l'ha in blu?", ko: '파란색 있어요?', pr: '체 라 인 블루'},
    {es: 'Mi sta grande / piccolo.', ko: '저한테 커요 / 작아요.', pr: '미 스따 그란데 / 삐꼴로'},
    {es: 'Lo prendo.', ko: '이걸로 살게요.', pr: '로 쁘렌도', mk: 'short'},
    {es: 'Accettate carte di credito?', ko: '신용카드 돼요?', pr: '앗체따떼 까르떼 디 끄레디또', mk: 'qa', ans: {es: 'Sì, certo. Anche il bancomat.', ko: '네, 물론이죠. 직불카드도 돼요.'}},
    {es: "È un po' caro. Mi fa uno sconto?", ko: '좀 비싸네요. 깎아 주실 수 있어요?', pr: '에 운 뽀 까로. 미 파 우노 스꼰또'},
    {es: 'Me lo può incartare?', ko: '선물 포장해 주실 수 있어요?', pr: '메 로 뿌오 인까르따레'},
    {es: 'Saldi', ko: '세일', pr: '살디', mk: 'look'},
    {es: 'Desidera altro?', ko: '더 필요한 거 있으세요?', pr: '데지데라 알뜨로', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"Mi sta bene."는 "나한테 잘 맞아요/어울려요"라는 뜻이에요. stare 동사로 옷이 몸에 맞는지 말하고, 주어는 옷이에요: La giacca mi sta grande(재킷이 나한테 커요). 복수면 Le scarpe mi stanno strette(신발이 꽉 껴요).'},
    {mk: 'culture', ko: '정찰제 매장에서는 흥정하지 않지만, 노천 시장에서는 여러 개를 사면서 가볍게 할인을 묻는 건 자연스러워요. 웃으면서 "E se ne prendo due?"(두 개 사면요?)라고 해 보세요.'},
    {mk: 'culture', ko: '이탈리아는 보통 1월 초와 7월 초에 큰 세일(saldi) 시즌이 시작돼요. EU 밖에서 온 여행자는 한 매장에서 일정 금액 이상 사면 부가세 환급(Tax Free)을 받을 수 있으니 여권을 챙기세요.'}
  ],
  vocab: [
    {es: 'il negozio', ko: '가게'}, {es: 'il prezzo', ko: '가격'}, {es: 'la taglia', ko: '(옷) 사이즈'},
    {es: 'il camerino', ko: '탈의실'}, {es: 'lo scontrino', ko: '영수증'}, {es: 'la carta', ko: '카드'},
    {es: 'i contanti', ko: '현금'}, {es: 'lo sconto', ko: '할인'}, {es: 'il regalo', ko: '선물'},
    {es: 'il sacchetto', ko: '봉투'}, {es: 'il mercato', ko: '시장'}, {es: 'la pelle', ko: '가죽'}
  ],
  quiz: [
    {q: '"이걸로 살게요."는?', opts: ['Sto solo guardando.', 'Lo prendo.', 'È troppo caro.', 'Desidera altro?'], a: 1, ex: 'prendere = 잡다, 가져가다 → 사다'},
    {q: '"Mi sta piccolo."의 뜻은?', opts: ['저한테 작아요', '저한테 커요', '잘 어울려요', '마음에 들어요'], a: 0, ex: 'piccolo = 작은'},
    {q: '가게 창문에 "Saldi"가 붙어 있다면?', opts: ['임시 휴업', '신상품', '현금만 가능', '세일 중'], a: 3, ex: 'saldi = 할인 판매'},
    {q: '"신용카드 돼요?"로 알맞은 것은?', opts: ["Ce l'ha in un'altra taglia?", 'Posso provarlo?', 'Accettate carte di credito?', "Dov'è la cassa?"], a: 2, ex: 'accettare = 받다, 허용하다'},
    {q: '"contanti"는?', opts: ['카드', '현금', '영수증', '거스름돈'], a: 1, ex: 'in contanti = 현금으로'}
  ],
  poll: {q: '이탈리아에서 꼭 사 오고 싶은 기념품은?', opts: ['🫒 올리브오일·발사믹 식초', '🍷 와인', '👜 가죽 제품', '☕ 모카포트·커피', '🍝 파스타·식재료', '⚽ 축구 유니폼']},
  write: {prompt: '가게에서 원하는 색이나 사이즈를 묻는 문장을 만들어 보세요.', pattern: "Ce l'ha in ___?", hint: '색(nero, rosso, verde…) 또는 사이즈(la taglia M, la 40…)', example: "Ce l'ha in nero, nella taglia M?"},
  dialog: { title: '피렌체 가죽 시장에서 지갑 사기', lines: [
    {who: 'npc', es: 'Buongiorno! Posso aiutarla?', ko: '안녕하세요! 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Buongiorno. Quanto costa questo portafoglio?', ko: '안녕하세요. 이 지갑 얼마예요?', ok: true},
      {es: "Buongiorno. Dov'è il bagno?", ko: '안녕하세요. 화장실 어디예요?', ok: false, why: '쇼핑 중이니 가격을 먼저 물어보세요.'}
    ]},
    {who: 'npc', es: 'Quello costa quaranta euro. È vera pelle.', ko: '그건 40유로예요. 진짜 가죽이에요.'},
    {who: 'me', opts: [
      {es: 'Mi sta grande.', ko: '저한테 커요.', ok: false, why: '지갑은 입는 게 아니에요. 가격 흥정이 자연스러워요.'},
      {es: "È molto bello, ma un po' caro. Mi fa uno sconto?", ko: '아주 예쁜데 좀 비싸요. 깎아 주실 수 있어요?', ok: true},
      {es: 'Quaranta, grazie. Arrivederci.', ko: '40이요, 감사해요. 안녕히.', ok: false, why: '사지도 않고 대화를 끝내 버렸어요.'}
    ]},
    {who: 'npc', es: 'Mmm… Se ne prende due, glieli do a settanta.', ko: '음… 두 개 사시면 70유로에 드릴게요.'},
    {who: 'me', opts: [
      {es: 'Va bene, ne prendo due. Accettate la carta?', ko: '좋아요, 두 개 살게요. 카드 돼요?', ok: true},
      {es: 'Non parlo inglese.', ko: '영어 못해요.', ok: false, why: '상인은 이탈리아어로 말하고 있어요.'}
    ]},
    {who: 'npc', es: 'Certo. Avvicini la carta qui, per favore.', ko: '물론이죠. 카드를 여기에 대 주세요.'},
    {who: 'me', opts: [
      {es: 'Posso provarlo?', ko: '입어 봐도 돼요?', ok: false, why: '결제 단계예요. 결제하고 인사하면 돼요.'},
      {es: 'Ecco fatto. Grazie mille!', ko: '됐네요. 정말 감사합니다!', ok: true}
    ]}
  ]}
});

/* ───────── 13. Comunicazioni ───────── */
window.VAMOS.chapters.push({
  id: 'communications', part: 'practical', no: 13, emoji: '📱',
  ko: '통신·인터넷', es: 'Comunicazioni', en: 'Communications',
  scene: '나폴리에 도착해 현지 유심(SIM)이 필요합니다. 휴대폰 매장에서 데이터 요금제를 고르고, 바에서 와이파이를 연결하고, 숙소에 전화로 도착 시간을 알리는 것이 미션입니다.',
  goals: ['유심·데이터 요금제 구입하기', '와이파이·충전 관련 질문하기', '전화 통화의 기본 표현 쓰기'],
  phrases: [
    {es: 'Vorrei una SIM.', ko: '유심 카드를 사고 싶어요.', pr: '보레이 우나 심', mk: 'short'},
    {es: 'Quanti giga sono inclusi?', ko: '데이터가 몇 기가 포함돼요?', pr: '꽌띠 기가 소노 인끌루지'},
    {es: "C'è il wi-fi qui?", ko: '여기 와이파이 있어요?', pr: '체 일 와이파이 뀌', mk: 'qa', ans: {es: 'Sì, la password è sullo scontrino.', ko: '네, 비밀번호는 영수증에 있어요.'}},
    {es: 'Non ho connessione.', ko: '인터넷 연결이 안 돼요.', pr: '논 오 꼰넷씨오네'},
    {es: 'Dove posso caricare il telefono?', ko: '휴대폰 어디서 충전할 수 있어요?', pr: '도베 뽓쏘 까리까레 일 뗄레포노'},
    {es: 'Ho il telefono scarico.', ko: '휴대폰 배터리가 다 됐어요.', pr: '오 일 뗄레포노 스까리꼬'},
    {es: 'Pronto?', ko: '여보세요?', pr: '쁘론또', mk: 'listen'},
    {es: 'Posso parlare con…?', ko: '…와 통화할 수 있을까요?', pr: '뽓쏘 빠를라레 꼰', mk: 'qa', ans: {es: 'Un attimo, per favore.', ko: '잠시만 기다리세요.'}},
    {es: 'La richiamo più tardi.', ko: '나중에 다시 전화드릴게요.', pr: '라 리끼아모 삐우 따르디'},
    {es: 'Non la sento bene.', ko: '잘 안 들려요.', pr: '논 라 센또 베네', mk: 'short'},
    {es: 'È caduta la linea.', ko: '전화가 끊겼어요.', pr: '에 까두따 라 리네아'},
    {es: 'Fuori servizio', ko: '고장 / 사용 불가', pr: '푸오리 세르비찌오', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '휴대폰은 il cellulare 또는 il telefonino라고 해요. 전화를 받을 때는 "Pronto?"(원래 "준비됐어요"라는 뜻)라고 말합니다. 존칭으로 통화할 때는 la(당신을)를 써서 La richiamo(다시 전화드릴게요)처럼 말해요.'},
    {mk: 'culture', ko: '이탈리아에서 유심을 개통하려면 신분 확인이 법적으로 필요해 여권을 꼭 가져가야 해요. 메신저는 WhatsApp이 압도적이라 숙소·투어·식당 연락도 WhatsApp으로 하는 경우가 많아요.'},
    {mk: 'culture', ko: '이탈리아 콘센트는 유럽형 2핀(C형)과 일렬 3핀(L형)이 섞여 있어요. 한국 플러그는 대부분 꽂히지만 굵은 플러그는 L형 콘센트에 안 들어갈 수 있으니 멀티 어댑터를 챙기면 편해요.'}
  ],
  vocab: [
    {es: 'il cellulare', ko: '휴대폰'}, {es: 'il caricabatterie', ko: '충전기'}, {es: 'la batteria', ko: '배터리'},
    {es: 'la password', ko: '비밀번호'}, {es: 'la chiamata', ko: '통화, 전화'}, {es: 'il messaggio', ko: '메시지'},
    {es: 'la copertura', ko: '(통신) 수신 범위'}, {es: 'la presa', ko: '콘센트'}, {es: 'i dati', ko: '데이터'},
    {es: "l'adattatore", ko: '어댑터'}, {es: "l'e-mail", ko: '이메일'}
  ],
  quiz: [
    {q: '"Ho il telefono scarico."는 어떤 상황?', opts: ['와이파이가 없어요', '배터리가 다 됐어요', '충전기를 잃어버렸어요', '전화가 끊겼어요'], a: 1, ex: 'scarico = 방전된'},
    {q: '이탈리아에서 전화를 받을 때 하는 말은?', opts: ['Ciao?', 'Prego?', 'Pronto?', 'Basta?'], a: 2, ex: 'Pronto? = 여보세요?'},
    {q: '"잘 안 들려요."는?', opts: ['Non la sento bene.', 'Non la vedo bene.', 'Non ho fame.', 'La richiamo più tardi.'], a: 0, ex: 'sentire = 듣다, 들리다'},
    {q: '"Fuori servizio" 표지가 붙은 자판기는?', opts: ['무료', '카드 전용', '24시간 운영', '고장'], a: 3, ex: '서비스 밖 = 사용 불가'},
    {q: '이탈리아에서 유심을 살 때 꼭 필요한 것은?', opts: ['학생증', '여권 (신분 확인)', '현지 주소 증명서', '한국 통장'], a: 1, ex: '유심 개통에는 신분 확인이 필요해 여권을 보여 줘야 해요.'}
  ],
  poll: {q: '해외여행 중 인터넷, 어떻게 쓰세요?', opts: ['📶 현지 유심', '🌐 eSIM', '📡 포켓 와이파이', '💳 통신사 로밍', '☕ 무료 와이파이만']},
  write: {prompt: '바나 숙소에서 필요한 것을 묻는 문장을 만들어 보세요.', pattern: 'Dove posso ___?', hint: 'caricare il telefono, connettermi al wi-fi, comprare una SIM…', example: 'Dove posso comprare una SIM?'},
  dialog: { title: '나폴리 휴대폰 매장에서 유심 사기', lines: [
    {who: 'npc', es: 'Salve! Come posso aiutarla?', ko: '안녕하세요! 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Vorrei una pizza margherita.', ko: '마르게리타 피자 하나 주세요.', ok: false, why: '휴대폰 매장이에요! 나폴리라 피자가 생각나긴 하지만요.'},
      {es: 'Salve. Vorrei una SIM con i dati.', ko: '안녕하세요. 데이터 되는 유심을 사고 싶어요.', ok: true}
    ]},
    {who: 'npc', es: "Certo. Abbiamo un'offerta con cento giga per trenta giorni.", ko: '물론이죠. 30일에 100기가 요금제가 있어요.'},
    {who: 'me', opts: [
      {es: 'Quanto costa? Sono incluse le chiamate?', ko: '얼마예요? 통화도 포함인가요?', ok: true},
      {es: 'Mi sta piccolo.', ko: '저한테 작아요.', ok: false, why: '옷 사이즈 표현이에요. 가격이나 조건을 물어보세요.'},
      {es: 'Vada sempre dritto.', ko: '쭉 직진하세요.', ok: false, why: '길 안내 표현이에요.'}
    ]},
    {who: 'npc', es: 'Costa quindici euro, con chiamate illimitate in Italia. Mi serve il passaporto per attivarla.', ko: '15유로이고 이탈리아 국내 통화 무제한이에요. 개통하려면 여권이 필요해요.'},
    {who: 'me', opts: [
      {es: 'Non ho niente da dichiarare.', ko: '신고할 물건이 없어요.', ok: false, why: '세관에서 쓰는 표현이에요.'},
      {es: 'Perfetto. Ecco il mio passaporto.', ko: '좋아요. 여기 제 여권이요.', ok: true}
    ]},
    {who: 'npc', es: 'Fatto. Adesso riavvii il telefono, per favore.', ko: '다 됐습니다. 이제 휴대폰을 재부팅해 주세요.'},
    {who: 'me', opts: [
      {es: 'Funziona! Grazie mille.', ko: '돼요! 정말 감사합니다.', ok: true},
      {es: 'Pronto?', ko: '여보세요?', ok: false, why: '전화를 받는 표현이에요. 감사 인사로 마무리하세요.'}
    ]}
  ]}
});
