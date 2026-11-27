window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 1. 이탈리아어 세계로 ===== */
window.VAMOS.chapters.push({
  id: 'intro', part: 'about', no: 1, emoji: '🌎',
  ko: '이탈리아어 세계로', es: "Il mondo dell'italiano", en: 'Introduction',
  widget: 'world',
  scene: '인천공항 출국 게이트 앞입니다. 비행기에 오르기 전, 이탈리아어가 쓰이는 지역들을 둘러보고 첫인사로 여행의 문을 열어 봅시다.',
  goals: ['이탈리아어가 쓰이는 나라와 지역을 말할 수 있다', '표준 이탈리아어와 지역 방언의 관계를 이해한다', '자기소개 첫 문장을 말할 수 있다'],
  phrases: [
    {es: 'Ciao!', ko: '안녕!(친한 사이)', pr: '차오', mk: 'short'},
    {es: 'Buongiorno!', ko: '안녕하세요!(아침~오후)', pr: '부온조르노'},
    {es: 'Parla italiano?', ko: '이탈리아어 하세요?', pr: '빠를라 이딸리아노', mk: 'qa', ans: {es: 'Sì, certo.', ko: '네, 물론이죠.'}},
    {es: 'Sono coreano. / Sono coreana.', ko: '저는 한국인이에요.(남/여)', pr: '소노 꼬레아노 / 소노 꼬레아나'},
    {es: 'Di dove sei?', ko: '어디서 왔어?', pr: '디 도베 세이', mk: 'qa', ans: {es: 'Sono di Seul.', ko: '서울에서 왔어요.'}},
    {es: "Parlo un po' d'italiano.", ko: '이탈리아어를 조금 해요.', pr: '빠를로 운 뽀 디딸리아노'},
    {es: "Sto imparando l'italiano.", ko: '이탈리아어를 배우는 중이에요.', pr: '스또 임빠란도 리딸리아노'},
    {es: 'Benvenuti in Italia!', ko: '이탈리아에 오신 걸 환영해요!', pr: '벤베누띠 인 이딸리아', mk: 'listen'},
    {es: 'Come si dice ... in italiano?', ko: '…를 이탈리아어로 어떻게 말해요?', pr: '꼬메 시 디체 … 인 이딸리아노'},
    {es: 'Vorrei visitare la Sicilia.', ko: '시칠리아에 가 보고 싶어요.', pr: '보레이 비지따레 라 시칠리아'},
    {es: 'Repubblica Italiana', ko: '이탈리아 공화국 (공식 국명 표기)', pr: '레뿝블리까 이딸리아나', mk: 'look'},
    {es: 'Buon viaggio!', ko: '즐거운 여행 되세요!', pr: '부온 비아조', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '이탈리아에는 표준어 말고도 나폴리어·시칠리아어·베네토어 같은 지역 말(dialetto)이 지금도 살아 있어요. 하지만 학교·방송·관광지에서는 모두 표준 이탈리아어를 쓰니 걱정하지 않아도 됩니다.'},
    {mk: 'culture', ko: 'Ciao는 친구·가족끼리 쓰는 반말 인사예요. 처음 보는 사람이나 가게 직원에게는 Buongiorno(늦은 오후부터는 Buonasera)라고 인사하는 것이 예의입니다.'},
    {mk: 'culture', ko: '이탈리아 밖에서도 이탈리아어를 만날 수 있어요. 스위스 남부 티치노주에서는 공용어이고, 산마리노와 바티칸에서도 일상적으로 이탈리아어를 씁니다.'}
  ],
  vocab: [
    {es: 'la lingua', ko: '언어'}, {es: 'il paese', ko: '나라'}, {es: 'la città', ko: '도시'},
    {es: 'il viaggio', ko: '여행'}, {es: 'il passaporto', ko: '여권'}, {es: 'il mondo', ko: '세계'},
    {es: 'la regione', ko: '지역·주(州)'}, {es: 'il dialetto', ko: '방언·지역어'},
    {es: 'il turista / la turista', ko: '관광객(남/여)'}, {es: 'il confine', ko: '국경'}
  ],
  quiz: [
    {q: '스위스에서 이탈리아어를 공용어로 쓰는 주(칸톤)는?', opts: ['제네바주', '티치노주', '취리히주', '베른주'], a: 1, ex: '스위스 남부 티치노(Ticino)주는 이탈리아어권이에요. 주도는 벨린초나(Bellinzona)입니다.'},
    {q: '"Sono di Seul."의 뜻은?', opts: ['서울에 살아요.', '서울에 가요.', '서울에서 왔어요.', '서울을 좋아해요.'], a: 2, ex: 'essere di + 도시 = …출신이다.'},
    {q: '오전에 처음 보는 가게 직원에게 하는 인사로 가장 알맞은 것은?', opts: ['Ciao!', 'Buonanotte!', 'Arrivederci!', 'Buongiorno!'], a: 3, ex: 'Ciao는 친한 사이의 인사예요. 처음 보는 사람에게는 Buongiorno!'},
    {q: '"이탈리아어 하세요?"를 정중하게(Lei) 물으면?', opts: ['Parla italiano?', 'Parli italiano?', 'Parlo italiano?', 'Parliamo italiano?'], a: 0, ex: 'Lei(당신)에게는 3인칭 단수 형태 parla를 써요.'},
    {q: '이탈리아어는 어느 언어 계통일까?', opts: ['게르만어', '로망스어', '슬라브어', '켈트어'], a: 1, ex: '라틴어에서 갈라져 나온 로망스어로, 스페인어·프랑스어·포르투갈어와 사촌이에요.'}
  ],
  poll: {q: '가장 가 보고 싶은 이탈리아 여행지는?', opts: ['🏛️ 로마', '🎨 피렌체', '🚣 베네치아', '🍋 아말피 해안', '👗 밀라노', '🌋 시칠리아']},
  write: {prompt: '나를 소개하는 첫 문장을 써 보세요.', pattern: 'Mi chiamo ___ e sono di ___.', hint: '이름과 출신 도시·나라를 넣어요.', example: 'Mi chiamo Minji e sono di Busan.'},
  dialog: { title: '비행기 옆자리 승객과 첫인사', lines: [
    {who: 'npc', es: 'Ciao! Vai anche tu a Roma?', ko: '안녕하세요! 당신도 로마 가세요?'},
    {who: 'me', opts: [
      {es: 'Sì, vado a Roma. E tu?', ko: '네, 로마 가요. 당신은요?', ok: true},
      {es: 'Arrivederci, a presto.', ko: '안녕히 가세요, 또 봐요.', ok: false, why: '대화를 시작하는데 작별 인사는 어색해요.'},
      {es: 'Sono le tre.', ko: '3시예요.', ok: false, why: '시간을 물은 게 아니에요.'}
    ]},
    {who: 'npc', es: "Anch'io. Di dove sei?", ko: '저도요. 어디서 왔어요?'},
    {who: 'me', opts: [
      {es: "Ho trent'anni.", ko: '서른 살이에요.', ok: false, why: '출신을 물었는데 나이를 답했어요.'},
      {es: 'Sono della Corea del Sud.', ko: '한국에서 왔어요.', ok: true},
      {es: 'Mi piace il caffè.', ko: '커피를 좋아해요.', ok: false, why: '질문과 관계없는 대답이에요.'}
    ]},
    {who: 'npc', es: "Che bello! Parli molto bene l'italiano.", ko: '좋네요! 이탈리아어 정말 잘하시네요.'},
    {who: 'me', opts: [
      {es: 'No, non parlo.', ko: '아뇨, 말 안 해요.', ok: false, why: '이탈리아어로 말하면서 못 한다고 하면 모순이에요.'},
      {es: 'Grazie, sto imparando.', ko: '고마워요, 배우는 중이에요.', ok: true}
    ]},
    {who: 'npc', es: 'Complimenti! Buon viaggio!', ko: '대단해요! 즐거운 여행 되세요!'}
  ]}
});

/* ===== 2. 여행 필수 표현 ===== */
window.VAMOS.chapters.push({
  id: 'top', part: 'about', no: 2, emoji: '⭐',
  ko: '여행 필수 표현', es: 'Frasi chiave', en: 'Top Phrases',
  scene: '로마 도착 첫날, 거리로 나섰습니다. 영업시간·무료 여부·감탄 표현 등 하루에도 몇 번씩 쓰는 생존 표현으로 무장해 봅시다.',
  goals: ['가게·박물관 영업시간과 무료 여부를 물을 수 있다', '현지인처럼 맞장구치는 감탄 표현을 쓸 수 있다', '모르는 말을 이탈리아어로 묻는 법을 익힌다'],
  phrases: [
    {es: 'A che ora aprite?', ko: '몇 시에 문 열어요?', pr: '아 께 오라 아쁘리떼', mk: 'qa', ans: {es: 'Alle nove.', ko: '9시에요.'}},
    {es: 'A che ora chiudete?', ko: '몇 시에 문 닫아요?', pr: '아 께 오라 끼우데떼'},
    {es: 'È gratis?', ko: '무료예요?', pr: '에 그라띠스', mk: 'short'},
    {es: "Quando è l'ingresso gratuito?", ko: '무료 입장은 언제예요?', pr: '꽌도 에 링그레쏘 그라뚜이또'},
    {es: "Dov'è il bagno?", ko: '화장실이 어디예요?', pr: '도베 일 바뇨', mk: 'qa', ans: {es: 'In fondo a destra.', ko: '안쪽 오른편이에요.'}},
    {es: 'Chiuso', ko: '영업 종료 / 닫힘', pr: '끼우조', mk: 'look'},
    {es: 'Che bello!', ko: '멋지다! / 좋다!', pr: '께 벨로', mk: 'short'},
    {es: 'Davvero?', ko: '진짜요?', pr: '다베로'},
    {es: 'Va bene.', ko: '오케이 / 알겠어요.', pr: '바 베네', mk: 'listen'},
    {es: 'Certo!', ko: '물론이죠!', pr: '체르또'},
    {es: 'Come si chiama questo?', ko: '이건 뭐라고 불러요?', pr: '꼬메 시 끼아마 꾸에스또'},
    {es: 'Dove si mangia bene qui vicino?', ko: '이 근처 어디가 맛있어요?', pr: '도베 시 만자 베네 뀌 비치노'}
  ],
  tips: [
    {mk: 'culture', ko: '이탈리아의 작은 가게나 성당은 점심 무렵(대략 13시~16시) 문을 닫는 경우가 많아요(pausa pranzo). 남부로 갈수록 휴식 시간이 길고, 대신 저녁 늦게까지 문을 엽니다.'},
    {mk: 'lang', ko: 'Va bene, Perfetto, Certo는 하루에도 수십 번 듣는 맞장구예요. Dai!는 상황에 따라 "에이~", "어서!", "설마!"가 되는 만능 감탄사입니다.'},
    {mk: 'culture', ko: '이탈리아 국립 박물관·유적지는 매달 첫째 일요일(Domenica al museo)에 무료로 개방하는 곳이 많아요. 다만 예약이 필요하거나 제외되는 곳도 있으니 미리 확인하세요.'}
  ],
  vocab: [
    {es: "l'ingresso", ko: '입구·입장'}, {es: "l'uscita", ko: '출구'}, {es: "l'orario", ko: '영업시간·시간표'},
    {es: 'il bagno', ko: '화장실'}, {es: 'il negozio', ko: '가게'}, {es: 'il museo', ko: '박물관'},
    {es: 'il biglietto', ko: '표·입장권'}, {es: 'la chiesa', ko: '성당·교회'}, {es: "l'aperitivo", ko: '아페리티보(식전주와 안주)'}
  ],
  quiz: [
    {q: '"몇 시에 문 닫아요?"는?', opts: ['A che ora aprite?', 'A che ora chiudete?', 'Che ore sono?', 'È aperto?'], a: 1, ex: 'chiudere(닫다) → chiudete.'},
    {q: '가게 문에 "Chiuso"라고 붙어 있다. 의미는?', opts: ['영업 중', '세일 중', '닫힘', '당기시오'], a: 2, ex: 'Aperto는 영업 중, Chiuso는 닫힘.'},
    {q: '친구 말에 "진짜?"라고 놀라며 되물을 때', opts: ['Davvero?', 'Va bene!', 'Salute!', 'Mi dispiace.'], a: 0, ex: 'Davvero? = 정말이야?'},
    {q: '"È gratis?"에 대한 자연스러운 대답은?', opts: ['Alle otto.', 'In fondo.', 'Prego.', 'Sì, la prima domenica del mese.'], a: 3, ex: '무료냐는 질문 → 네, 매달 첫째 일요일에요.'},
    {q: '이탈리아에서 "OK, 알겠어"의 의미로 가장 많이 쓰는 말은?', opts: ['Va bene', 'Che bello', 'Ciao', 'Buona giorno'], a: 0, ex: 'Va bene = OK. (인사는 Buongiorno가 올바른 형태예요)'}
  ],
  poll: {q: '여행지에서 가장 먼저 물어볼 것 같은 질문은?', opts: ['🚻 화장실 위치', '🕘 영업시간', '💸 무료 여부', '📶 와이파이', '🍝 맛집 추천']},
  write: {prompt: '가고 싶은 장소의 영업시간을 묻는 문장을 써 보세요.', pattern: 'A che ora apre ___?', hint: 'il museo, la farmacia, il mercato 등', example: 'A che ora apre il mercato?'},
  dialog: { title: '로마의 미술관 매표소에서', lines: [
    {who: 'npc', es: 'Buongiorno. Desidera?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: "Buongiorno. Quando è l'ingresso gratuito?", ko: '안녕하세요. 무료 입장은 언제예요?', ok: true},
      {es: 'Una birra, per favore.', ko: '맥주 한 잔 주세요.', ok: false, why: '미술관 매표소에서 맥주를 주문하네요.'},
      {es: "Dov'è l'hotel?", ko: '호텔이 어디예요?', ok: false, why: '매표소 직원에게 할 질문으로는 엉뚱해요.'}
    ]},
    {who: 'npc', es: 'La prima domenica del mese, ma bisogna prenotare.', ko: '매달 첫째 일요일이에요. 하지만 예약해야 해요.'},
    {who: 'me', opts: [
      {es: 'Certo!', ko: '물론이죠!', ok: false, why: '정보를 들었을 때는 "알겠어요"가 자연스러워요.'},
      {es: 'Va bene. E oggi a che ora chiudete?', ko: '알겠어요. 오늘은 몇 시에 닫아요?', ok: true}
    ]},
    {who: 'npc', es: 'Oggi chiudiamo alle sette.', ko: '오늘은 7시에 닫아요.'},
    {who: 'me', opts: [
      {es: 'Mi dispiace molto.', ko: '정말 죄송합니다.', ok: false, why: '사과할 상황이 아니에요.'},
      {es: 'Ho fame.', ko: '배고파요.', ok: false, why: '대화 흐름과 상관없어요.'},
      {es: 'Perfetto! Allora prenoto per domenica. Grazie.', ko: '좋아요! 그럼 일요일로 예약할게요. 감사합니다.', ok: true}
    ]},
    {who: 'npc', es: 'Prego. Arrivederci!', ko: '천만에요. 안녕히 가세요!'}
  ]}
});

/* ===== 3. 발음 ===== */
window.VAMOS.chapters.push({
  id: 'pron', part: 'about', no: 3, emoji: '🗣️',
  ko: '발음', es: 'Pronuncia', en: 'Pronunciation',
  widget: 'pron',
  scene: '호텔 체크인 전에 거리 표지판과 메뉴판을 소리 내어 읽어 보는 시간! 이탈리아어는 대부분 쓰인 대로 읽는 언어라 c·g 규칙과 겹자음만 알면 바로 읽을 수 있어요.',
  goals: ['다섯 개 모음을 또렷하게 발음할 수 있다', 'c·g·gn·gli·sc 등 철자별 소리를 구별할 수 있다', '겹자음과 강세를 살려 단어를 읽을 수 있다'],
  phrases: [
    {es: 'Italia', ko: '이탈리아', pr: '이딸리아', mk: 'short'},
    {es: 'la pizza', ko: '피자 (zz는 ㅊ에 가까운 소리)', pr: '라 삣짜'},
    {es: 'ciao / chiesa', ko: '안녕 / 성당 (ci는 ㅊ, chi는 ㄲ)', pr: '차오 / 끼에자'},
    {es: 'il gelato', ko: '젤라토 (ge는 ㅈ)', pr: '일 젤라또', mk: 'look'},
    {es: 'gli gnocchi', ko: '뇨키 (gn은 뇨)', pr: '리 뇩끼'},
    {es: 'la famiglia', ko: '가족 (gli는 부드러운 리)', pr: '라 파밀리아'},
    {es: 'il pesce', ko: '생선 (sce는 셰)', pr: '일 뻬셰'},
    {es: 'sette / sete', ko: '7 / 갈증 (겹자음 주의!)', pr: '셋떼 / 세떼'},
    {es: 'Come si pronuncia?', ko: '어떻게 발음해요?', pr: '꼬메 시 쁘로눈차', mk: 'qa', ans: {es: 'Si pronuncia così: ...', ko: '이렇게 발음해요: …'}},
    {es: 'Più piano, per favore.', ko: '좀 더 천천히요.', pr: '삐우 삐아노, 뻬르 파보레', mk: 'short'},
    {es: 'il caffè', ko: '커피 (끝 è에 강세)', pr: '일 깝페', mk: 'listen'},
    {es: 'la città', ko: '도시 (끝 à에 강세)', pr: '라 칫따'}
  ],
  tips: [
    {mk: 'lang', ko: 'c와 g 뒤에 e·i가 오면 ㅊ·ㅈ(ciao, gelato), a·o·u가 오면 ㄲ·ㄱ(casa, gatto) 소리가 나요. 그 사이에 h를 넣으면(che, chi, ghe, ghi) 다시 ㄲ·ㄱ 소리로 돌아갑니다. 그래서 spaghetti는 "스빠게띠"예요.'},
    {mk: 'lang', ko: '강세는 대부분 끝에서 두 번째 음절에 와요(pa-STA, ge-LA-to). 마지막 음절에 강세가 오면 città, caffè, perché처럼 부호로 표시합니다.'},
    {mk: 'culture', ko: '겹자음은 한 박자 멈췄다가 힘주어 발음하세요. nonno(할아버지)를 짧게 nono라고 하면 "아홉 번째"가 돼요. 현지인들은 외국인이 겹자음을 살려 말하면 무척 반가워합니다.'}
  ],
  vocab: [
    {es: 'la vocale', ko: '모음'}, {es: 'la consonante', ko: '자음'}, {es: 'la sillaba', ko: '음절'},
    {es: "l'accento", ko: '강세·억양'}, {es: 'la lettera', ko: '글자'}, {es: 'la parola', ko: '단어'},
    {es: 'la doppia', ko: '겹자음'}, {es: 'la frase', ko: '문장'}, {es: "l'alfabeto", ko: '알파벳'}
  ],
  quiz: [
    {q: 'hotel의 h는 어떻게 발음할까?', opts: ['ㅎ', '소리 내지 않음', 'ㅊ', 'ㅋ'], a: 1, ex: '이탈리아어의 h는 항상 묵음이에요: 오뗄.'},
    {q: 'ciao의 ci 소리에 가장 가까운 것은?', opts: ['ㅅ', 'ㅋ', 'ㅊ', 'ㄲ'], a: 2, ex: 'c + e·i = ㅊ 소리예요.'},
    {q: 'chiesa(성당)의 chi는 어떻게 읽을까?', opts: ['치', '시', '히', '끼'], a: 3, ex: 'ch + e·i는 ㄲ 소리예요: 끼에자.'},
    {q: 'gnocchi의 gn 소리에 가장 가까운 것은?', opts: ['ㄴ+이 (뇨)', 'ㄱ+ㄴ (그노)', 'ㅇ', 'ㄹ'], a: 0, ex: 'gn은 "냐, 녜, 뇨"처럼 발음해요.'},
    {q: 'sette(7)와 sete(갈증)를 구별하는 것은?', opts: ['모음 소리', '겹자음 tt의 길이', '강세 부호', '명사의 성'], a: 1, ex: 'tt는 한 박자 멈췄다 발음해요: 셋떼 vs 세떼.'}
  ],
  poll: {q: '가장 발음하기 어려운 이탈리아어 소리는?', opts: ['🌀 r (혀 떨기)', '✌️ 겹자음 (tt, ll…)', '👅 gli', '🔤 gn', '🎯 c·g 규칙']},
  write: {prompt: '가장 좋아하는 이탈리아어 단어를 쓰고, 한글로 발음을 달아 보세요.', pattern: '___ (발음: ___)', hint: 'cappuccino, spaghetti, bellissimo 등', example: 'cappuccino (발음: 깝뿌치노)'},
  dialog: { title: '바(bar)에서 발음 확인하기', lines: [
    {who: 'npc', es: 'Buongiorno, cosa le preparo?', ko: '안녕하세요, 뭘 준비해 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Un cappello, per favore.', ko: '모자 하나 주세요.', ok: false, why: 'cappello(모자)! 바에서 주문할 게 아니죠. 비슷한 소리 주의!'},
      {es: 'Un cappuccino, per favore.', ko: '카푸치노 한 잔 주세요.', ok: true},
      {es: 'Un hotel, per favore.', ko: '호텔 하나 주세요.', ok: false, why: '바에서 호텔을 주문할 수는 없어요.'}
    ]},
    {who: 'npc', es: 'Con cacao? E qualcosa da mangiare? Abbiamo cornetti.', ko: '코코아 뿌릴까요? 먹을 것도요? 코르네토 있어요.'},
    {who: 'me', opts: [
      {es: 'Scusi, più piano, per favore.', ko: '죄송해요, 좀 더 천천히요.', ok: true},
      {es: 'Arrivederci.', ko: '안녕히 계세요.', ok: false, why: '주문 중에 갑자기 떠나는 인사예요.'}
    ]},
    {who: 'npc', es: 'Certo. Con ca-ca-o? E un cor-net-to?', ko: '물론이죠. 코-코-아 뿌릴까요? 코르-네-토도요?'},
    {who: 'me', opts: [
      {es: 'Non parlo inglese.', ko: '영어 못해요.', ok: false, why: '직원은 이탈리아어로 말하고 있어요.'},
      {es: 'Sì, con cacao e un cornetto.', ko: '네, 코코아 뿌리고 코르네토도 주세요.', ok: true},
      {es: 'Sono le due.', ko: '2시예요.', ok: false, why: '주문에 대한 대답이 아니에요.'}
    ]},
    {who: 'npc', es: 'Pronuncia perfetta! Arriva subito.', ko: '발음 완벽해요! 바로 나와요.'}
  ]}
});

/* ===== 4. 여행 문법 ===== */
window.VAMOS.chapters.push({
  id: 'grammar', part: 'about', no: 4, emoji: '🧩',
  ko: '여행 문법', es: 'Grammatica', en: 'Grammar',
  widget: 'conjugate',
  scene: '여행 중 문장을 스스로 조립하고 싶어졌어요. 존댓말(Lei)과 반말(tu), 명사의 성과 관사, essere/avere, vorrei, c\'è 같은 핵심 뼈대만 익히면 수백 개 문장을 만들 수 있어요.',
  goals: ['tu와 Lei를 상황에 맞게 고를 수 있다', "essere와 avere, c'è / ci sono의 쓰임을 구별할 수 있다", 'vorrei와 posso로 원하는 것을 정중하게 말할 수 있다'],
  phrases: [
    {es: 'Come sta?', ko: '어떻게 지내세요?(존댓말)', pr: '꼬메 스따', mk: 'qa', ans: {es: 'Molto bene, grazie. E Lei?', ko: '아주 좋아요, 고마워요. 당신은요?'}},
    {es: 'Come stai?', ko: '잘 지내?(반말)', pr: '꼬메 스따이', mk: 'short'},
    {es: 'Sono stanco. / Sono stanca.', ko: '피곤해요.(남/여)', pr: '소노 스딴꼬 / 소노 스딴까'},
    {es: 'Ho una prenotazione.', ko: '예약이 있어요.', pr: '오 우나 쁘레노따찌오네'},
    {es: 'Ho fame.', ko: '배고파요.', pr: '오 파메'},
    {es: 'Vorrei una camera.', ko: '방 하나 원해요.(정중)', pr: '보레이 우나 까메라'},
    {es: 'Vado a visitare il Colosseo.', ko: '콜로세움 보러 가요.', pr: '바도 아 비지따레 일 꼴롯쎄오'},
    {es: 'Posso pagare con la carta?', ko: '카드로 내도 돼요?', pr: '뽀쏘 빠가레 꼰 라 까르따', mk: 'qa', ans: {es: 'Sì, certo.', ko: '네, 물론이죠.'}},
    {es: 'Mi piace il vino rosso.', ko: '레드 와인을 좋아해요.', pr: '미 삐아체 일 비노 롯쏘'},
    {es: "C'è un bancomat qui vicino?", ko: '이 근처에 ATM 있어요?', pr: '체 운 방꼬맛 뀌 비치노', mk: 'listen'},
    {es: 'il / la · un / una', ko: '정관사·부정관사 (남성/여성)', pr: '일 / 라 · 운 / 우나', mk: 'look'},
    {es: 'Ci sono due musei qui.', ko: '여기 박물관이 두 개 있어요.', pr: '치 소노 두에 무제이 뀌'}
  ],
  tips: [
    {mk: 'lang', ko: '처음 만난 어른·직원에게는 Lei(당신)를 쓰면 안전해요. 동사는 3인칭 단수 형태를 씁니다: Parla inglese? 친구·또래·아이에게는 tu를 써요.'},
    {mk: 'lang', ko: '명사는 남성·여성이 있어요. 대체로 -o는 남성(il treno), -a는 여성(la pizza)이고, -e로 끝나면 따로 외워야 해요(il pane, la notte). s+자음이나 z로 시작하는 남성 명사 앞에서는 관사가 lo가 됩니다(lo zaino).'},
    {mk: 'culture', ko: '이탈리아의 젊은 층은 처음부터 tu를 쓰는 경우가 많아요. 상대가 "Diamoci del tu!"(우리 말 놓아요!)라고 하면 편하게 반말로 바꾸면 됩니다.'}
  ],
  vocab: [
    {es: 'il verbo', ko: '동사'}, {es: 'il nome', ko: '명사·이름'}, {es: "l'articolo", ko: '관사'},
    {es: 'il genere', ko: '성(남성·여성)'}, {es: 'la prenotazione', ko: '예약'}, {es: 'la camera', ko: '(호텔) 방'},
    {es: 'la carta', ko: '카드'}, {es: 'il bancomat', ko: 'ATM·직불카드'}, {es: 'il problema', ko: '문제(남성명사 주의)'}, {es: 'la mano', ko: '손(여성명사 주의)'}
  ],
  quiz: [
    {q: '호텔 직원에게 정중하게 "영어 하세요?"라고 할 때', opts: ['Parli inglese?', 'Parla inglese?', 'Parlo inglese?', 'Parliamo inglese?'], a: 1, ex: 'Lei + 3인칭 단수 동사 parla.'},
    {q: '"배고파요"는 이탈리아어로?', opts: ['Sono fame.', 'Sto fame.', 'Ho fame.', "C'è fame."], a: 2, ex: '배고픔·목마름·추위는 avere로 표현해요: ho fame / sete / freddo.'},
    {q: '"이 근처에 ATM 있어요?"', opts: ['Sono un bancomat?', 'Ho un bancomat?', 'Va un bancomat?', "C'è un bancomat qui vicino?"], a: 3, ex: "c'è + 단수 / ci sono + 복수 = …이 있다."},
    {q: '"방 하나 원해요"를 가장 정중하게 말하면?', opts: ['Vorrei una camera.', 'Voglio una camera!', 'Ho una camera.', 'Sono una camera.'], a: 0, ex: 'vorrei는 volere(원하다)의 조건법으로, "~하고 싶은데요"라는 공손한 표현이에요.'},
    {q: 'zaino(배낭) 앞에 오는 정관사는?', opts: ['il', 'lo', 'la', 'i'], a: 1, ex: 'z나 s+자음으로 시작하는 남성 명사 앞에서는 lo: lo zaino, lo studente.'}
  ],
  poll: {q: '이탈리아어 문법에서 가장 헷갈리는 것은?', opts: ['🤝 tu vs Lei', '🚹🚺 명사의 성과 관사', '🔄 동사 변화', "📌 c'è / ci sono", '⏳ 과거 시제']},
  write: {prompt: '여행 계획을 vado a + 동사원형으로 써 보세요.', pattern: 'Vado a ___.', hint: 'visitare, mangiare, vedere, comprare + 대상', example: 'Vado a mangiare la pizza a Napoli.'},
  dialog: { title: '호텔 프런트에서 문법 실전', lines: [
    {who: 'npc', es: 'Buonasera. Come posso aiutarla?', ko: '안녕하세요(저녁). 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Sono una prenotazione.', ko: '저는 예약이에요.', ok: false, why: '"예약이 있다"는 avere를 써요: Ho una prenotazione.'},
      {es: 'Ho una prenotazione a nome Kim.', ko: '김으로 예약했어요.', ok: true},
      {es: 'Sto una prenotazione.', ko: '저는 예약 상태예요.', ok: false, why: 'stare도 맞지 않아요. Ho una prenotazione!'}
    ]},
    {who: 'npc', es: 'Perfetto. Lei è coreano?', ko: '좋습니다. 한국 분이세요?'},
    {who: 'me', opts: [
      {es: 'Sì, sono coreano.', ko: '네, 한국인이에요.', ok: true},
      {es: 'Sì, ho coreano.', ko: '네, 한국인을 가지고 있어요.', ok: false, why: '국적은 essere로 말해요: sono coreano.'}
    ]},
    {who: 'npc', es: "Ecco la chiave. Ha bisogno di qualcos'altro?", ko: '열쇠 여기 있습니다. 더 필요한 거 있으세요?'},
    {who: 'me', opts: [
      {es: 'Vado a ho una mappa.', ko: '(틀린 문장)', ok: false, why: 'vado a 다음에는 동사원형이 와야 해요.'},
      {es: 'Mi piacciono la mappa.', ko: '(틀린 문장)', ok: false, why: '단수 명사에는 piace. 게다가 지도를 "좋아한다"는 뜻이 돼요.'},
      {es: 'Sì, vorrei una mappa della città.', ko: '네, 시내 지도를 하나 받고 싶어요.', ok: true}
    ]},
    {who: 'npc', es: 'Certo, ecco a Lei. Buon soggiorno!', ko: '물론이죠, 여기 있습니다. 즐거운 숙박 되세요!'}
  ]}
});

/* ===== 5. 알아듣기 ===== */
window.VAMOS.chapters.push({
  id: 'understanding', part: 'basics', no: 5, emoji: '👂',
  ko: '알아듣기', es: 'Capire', en: 'Understanding',
  scene: "로마 캄포 데 피오리(Campo de' Fiori) 시장의 상인이 빠른 이탈리아어로 말을 쏟아냅니다. 당황하지 말고 다시 말해 달라고, 천천히 써 달라고 요청하는 표현으로 대화를 이어가 봅시다.",
  goals: ['못 알아들었을 때 반복·천천히를 요청할 수 있다', '뜻과 철자를 물어볼 수 있다', '이해 여부를 확인하는 표현을 알아듣는다'],
  phrases: [
    {es: 'Parla inglese?', ko: '영어 하세요?', pr: '빠를라 잉글레제', mk: 'qa', ans: {es: 'No, mi dispiace. Solo italiano.', ko: '아뇨, 죄송해요. 이탈리아어만요.'}},
    {es: 'Qualcuno parla inglese?', ko: '영어 하시는 분 있나요?', pr: '꽐꾸노 빠를라 잉글레제'},
    {es: 'Non capisco.', ko: '이해 못 했어요.', pr: '논 까삐스꼬', mk: 'short'},
    {es: 'Ha capito?', ko: '이해하셨어요?', pr: '아 까삐또', mk: 'listen'},
    {es: 'Può ripetere, per favore?', ko: '다시 말씀해 주시겠어요?', pr: '뿌오 리뻬떼레, 뻬르 파보레'},
    {es: 'Può parlare più lentamente?', ko: '좀 더 천천히 말씀해 주시겠어요?', pr: '뿌오 빠를라레 삐우 렌따멘떼'},
    {es: 'Che cosa significa ...?', ko: '…는 무슨 뜻이에요?', pr: '께 꼬자 시니피까 …', mk: 'qa', ans: {es: 'Significa "economico".', ko: '"싸다"라는 뜻이에요.'}},
    {es: 'Come si scrive?', ko: '어떻게 써요?(철자)', pr: '꼬메 시 스끄리베'},
    {es: 'Me lo può scrivere?', ko: '그걸 적어 주시겠어요?', pr: '메 로 뿌오 스끄리베레'},
    {es: 'Come?', ko: '네?(다시 말해 달라는 뜻)', pr: '꼬메', mk: 'short'},
    {es: 'Scusi, non ho sentito.', ko: '죄송해요, 못 들었어요.', pr: '스꾸지, 논 오 센띠또'},
    {es: 'Informazioni', ko: '안내소', pr: '인포르마찌오니', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '못 알아들었을 때 "Cosa?"보다 "Come?"나 "Scusi?"가 훨씬 부드럽게 들려요. 한국어의 "네?"와 비슷한 느낌입니다.'},
    {mk: 'culture', ko: '이탈리아 사람들은 말이 빠르고 손짓(gesti)이 아주 풍부해요. 손 모양과 표정만 봐도 뜻의 절반은 통합니다. "Più piano, per favore"라고 웃으며 부탁하면 대부분 기꺼이 천천히 다시 말해 줘요.'}
  ],
  vocab: [
    {es: 'la parola', ko: '단어'}, {es: 'il significato', ko: '의미'}, {es: 'la domanda', ko: '질문'},
    {es: 'la risposta', ko: '대답'}, {es: "l'inglese", ko: '영어'}, {es: 'il dizionario', ko: '사전'},
    {es: 'il traduttore', ko: '번역기·통역사'}, {es: 'le informazioni', ko: '정보·안내'}
  ],
  quiz: [
    {q: '상대가 너무 빨리 말할 때 쓰는 표현은?', opts: ['Può parlare più lentamente?', "Dov'è?", 'Quanto costa?', 'Arrivederci!'], a: 0, ex: 'più lentamente = 더 천천히.'},
    {q: '"Non capisco."의 뜻은?', opts: ['몰라요(정보)', '이해 못 했어요', '안 들려요', '필요 없어요'], a: 1, ex: 'capire = 이해하다.'},
    {q: '단어의 뜻을 물을 때', opts: ['Come ti chiami?', 'Che ore sono?', 'Che cosa significa "economico"?', 'Di dove sei?'], a: 2, ex: 'significare = 의미하다.'},
    {q: '직원이 "Ha capito?"라고 물었다. 무슨 뜻일까?', opts: ['들어오세요?', '기다리세요?', '주문하시겠어요?', '이해하셨어요?'], a: 3, ex: '확인 질문이에요. "Sì, ho capito."로 답해요.'},
    {q: '주소를 받아 적고 싶을 때 가장 알맞은 표현은?', opts: ['Me lo può scrivere?', 'Non parlo italiano.', "C'è il wi-fi?", 'Mi dispiace.'], a: 0, ex: '적어 달라고 부탁하는 표현이에요.'}
  ],
  poll: {q: '말을 못 알아들었을 때 나의 생존 전략은?', opts: ['🔁 다시 말해 달라고 한다', '🐢 천천히 부탁한다', '📱 번역 앱을 켠다', '✍️ 적어 달라고 한다', '😅 웃으며 Sì라고 한다']},
  write: {prompt: '모르는 단어의 뜻을 묻는 문장을 써 보세요.', pattern: 'Che cosa significa "___"?', hint: '여행 중 본 간판이나 메뉴 단어를 넣어 보세요.', example: 'Che cosa significa "coperto"?'},
  dialog: { title: '시장에서 빠른 상인과 대화하기', lines: [
    {who: 'npc', es: 'Buongiorno! Queste arance sono siciliane, dolcissime, due euro al chilo!', ko: '안녕하세요! 이 오렌지는 시칠리아산이고 아주 달아요, 1킬로에 2유로예요!'},
    {who: 'me', opts: [
      {es: 'Scusi, può parlare più lentamente?', ko: '죄송해요, 좀 더 천천히 말씀해 주시겠어요?', ok: true},
      {es: "Ho vent'anni.", ko: '스무 살이에요.', ok: false, why: '나이를 묻지 않았어요.'},
      {es: 'Buon viaggio!', ko: '즐거운 여행 되세요!', ok: false, why: '여행자는 바로 나예요!'}
    ]},
    {who: 'npc', es: 'Certo. A-ran-ce... due euro... al chi-lo.', ko: '물론이죠. 오-렌-지… 2유로… 1킬로에.'},
    {who: 'me', opts: [
      {es: 'No, grazie, non capisco niente.', ko: '아뇨, 하나도 모르겠어요.', ok: false, why: '이번에는 천천히 말해 줬으니 이어서 질문해 봐요.'},
      {es: 'Ho capito. Che cosa significa "dolcissime"?', ko: '알겠어요. "dolcissime"는 무슨 뜻이에요?', ok: true}
    ]},
    {who: 'npc', es: 'Dolcissime... molto, molto dolci, come lo zucchero!', ko: 'Dolcissime는… 아주아주 달다는 뜻이에요, 설탕처럼요!'},
    {who: 'me', opts: [
      {es: 'Ah, va bene! Un chilo, per favore.', ko: '아, 알겠어요! 1킬로 주세요.', ok: true},
      {es: 'Come ti chiami?', ko: '이름이 뭐야?', ok: false, why: '물건을 사는 흐름에서 갑자기 이름을 묻네요.'},
      {es: "Dov'è il bagno?", ko: '화장실 어디예요?', ok: false, why: '대화 흐름과 맞지 않아요.'}
    ]},
    {who: 'npc', es: 'Ecco a Lei. Parla proprio bene!', ko: '여기 있습니다. 말씀 정말 잘하시네요!'}
  ]}
});

/* ===== 6. 숫자와 수량 ===== */
window.VAMOS.chapters.push({
  id: 'numbers', part: 'basics', no: 6, emoji: '🔢',
  ko: '숫자와 수량', es: 'Numeri', en: 'Numbers & Amounts',
  widget: 'numbers',
  scene: '동네 시장과 빵집(forno), 식료품점(alimentari)에서 가격을 듣고, 개수와 무게를 말해야 합니다. 기수·서수·수량 표현을 익혀 계산대 앞에서 당황하지 않도록 해요.',
  goals: ['0~1000까지의 기수를 듣고 말할 수 있다', '첫 번째·두 번째 등 서수를 쓸 수 있다', '조금·많이·반·킬로·etto 등 수량을 표현할 수 있다'],
  phrases: [
    {es: 'Quanto costa?', ko: '얼마예요?', pr: '꽌또 꼬스따', mk: 'qa', ans: {es: 'Costa cinque euro.', ko: '5유로예요.'}},
    {es: 'Quanti ne vuole?', ko: '몇 개 드릴까요?', pr: '꽌띠 네 부올레', mk: 'listen'},
    {es: 'Due, per favore.', ko: '두 개 주세요.', pr: '두에, 뻬르 파보레', mk: 'short'},
    {es: 'Mezzo chilo di pomodori.', ko: '토마토 반 킬로요.', pr: '멧쪼 낄로 디 뽀모도리'},
    {es: "Un po' di più.", ko: '조금 더요.', pr: '운 뽀 디 삐우'},
    {es: 'È troppo.', ko: '너무 많아요.', pr: '에 뜨롭뽀'},
    {es: 'Una dozzina di uova.', ko: '달걀 한 다스(12개).', pr: '우나 돗찌나 디 우오바'},
    {es: 'la prima strada', ko: '첫 번째 길', pr: '라 쁘리마 스뜨라다'},
    {es: 'il primo piano', ko: '1층(한국식 2층)', pr: '일 쁘리모 삐아노', mk: 'look'},
    {es: 'Sono venti euro e cinquanta.', ko: '20유로 50센트예요.', pr: '소노 벤띠 에우로 에 친꽌따', mk: 'listen'},
    {es: 'Un etto di prosciutto, per favore.', ko: '프로슈토 100그램 주세요.', pr: '운 엣또 디 쁘로슈또, 뻬르 파보레'},
    {es: 'Quanti siete?', ko: '몇 분이세요?', pr: '꽌띠 시에떼', mk: 'qa', ans: {es: 'Siamo in quattro.', ko: '네 명이에요.'}}
  ],
  tips: [
    {mk: 'lang', ko: '숫자는 붙여서 한 단어로 써요(trentacinque = 35). uno·otto 앞에서는 십의 자리 끝모음이 빠지고(ventuno, ventotto), 끝자리 3은 tré로 씁니다(ventitré). 1000은 mille, 2000부터는 duemila처럼 -mila가 붙어요.'},
    {mk: 'culture', ko: '이탈리아 정육점·식료품점에서는 무게를 etto(100그램) 단위로 주문해요. "Due etti di formaggio"는 치즈 200그램이에요. 가격은 소수점에 쉼표를 써서 12,50 €처럼 표기합니다.'},
    {mk: 'culture', ko: '이탈리아의 piano terra(0층)는 한국의 1층이에요. primo piano는 한국식 2층이니 숙소 층수를 볼 때 주의하세요. 엘리베이터 버튼의 T(terra)나 0이 지상층입니다.'}
  ],
  vocab: [
    {es: 'il numero', ko: '숫자·번호'}, {es: 'il chilo', ko: '킬로그램'}, {es: "l'etto", ko: '100그램'},
    {es: 'la dozzina', ko: '다스(12개)'}, {es: 'la metà', ko: '반·절반'}, {es: 'il pezzo', ko: '조각·개'},
    {es: 'la bottiglia', ko: '병'}, {es: 'la lattina', ko: '캔'}, {es: 'il pacchetto', ko: '봉지·꾸러미'}, {es: 'il paio', ko: '켤레·쌍'}
  ],
  quiz: [
    {q: '"quindici"는 몇일까?', opts: ['5', '15', '50', '500'], a: 1, ex: 'cinque 5, quindici 15, cinquanta 50, cinquecento 500.'},
    {q: '45를 이탈리아어로?', opts: ['quaranta e cinque', 'quattro cinque', 'quarantacinque', 'cinquantaquattro'], a: 2, ex: '십의 자리와 일의 자리를 한 단어로 붙여 써요.'},
    {q: '"mezzo chilo"는?', opts: ['1킬로', '2킬로', '100그램', '반 킬로'], a: 3, ex: 'mezzo = 절반.'},
    {q: '"세 번째 길"을 이탈리아어로?', opts: ['la terza strada', 'la tre strada', 'la terzo strada', 'la strada tre'], a: 0, ex: '서수 terzo는 여성 명사 앞에서 terza가 돼요.'},
    {q: '"Due etti di formaggio"는 치즈 몇 그램일까?', opts: ['20그램', '200그램', '2킬로', '2그램'], a: 1, ex: 'etto = 100그램이에요.'}
  ],
  poll: {q: '여행 중 숫자를 가장 많이 듣게 되는 곳은?', opts: ['🛒 시장·마트', '🍽️ 식당 계산', '🏨 호텔 방 번호', '🚆 기차 승강장', '🚕 택시 요금']},
  write: {prompt: '시장에서 원하는 물건과 수량을 주문해 보세요.', pattern: 'Vorrei ___ di ___, per favore.', hint: 'un chilo, mezzo chilo, due etti, una dozzina, due bottiglie…', example: 'Vorrei mezzo chilo di fragole, per favore.'},
  dialog: { title: '과일 가게에서 장보기', lines: [
    {who: 'npc', es: 'Buongiorno, cosa le do?', ko: '안녕하세요, 뭘 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Buongiorno. Un chilo di mele, per favore.', ko: '안녕하세요. 사과 1킬로 주세요.', ok: true},
      {es: 'Siamo in quattro.', ko: '네 명이에요.', ok: false, why: '식당 인원을 말하는 표현이에요.'},
      {es: 'Il primo piano.', ko: '1층이요.', ok: false, why: '과일 가게에서 층수를 말하네요.'}
    ]},
    {who: 'npc', es: 'Ecco. Altro?', ko: '여기 있습니다. 또 필요한 거 있으세요?'},
    {who: 'me', opts: [
      {es: "Sì, cento chili d'uva.", ko: '네, 포도 100킬로요.', ok: false, why: '100킬로는 여행자에게 너무 많아요! cento = 100.'},
      {es: "Sì, mezzo chilo d'uva.", ko: '네, 포도 반 킬로요.', ok: true}
    ]},
    {who: 'npc', es: 'Benissimo. Sono tre euro e venti.', ko: '좋아요. 3유로 20센트입니다.'},
    {who: 'me', opts: [
      {es: 'Trenta euro? È tanto!', ko: '30유로요? 비싸요!', ok: false, why: 'tre(3)와 trenta(30)를 혼동했어요.'},
      {es: 'Ecco cinque euro.', ko: '여기 5유로요.', ok: true},
      {es: 'Quanti ne vuole?', ko: '몇 개 원하세요?', ok: false, why: '그건 상인이 하는 질문이에요.'}
    ]},
    {who: 'npc', es: 'Grazie. Ecco il resto: un euro e ottanta.', ko: '감사합니다. 거스름돈 1유로 80센트입니다.'}
  ]}
});

/* ===== 7. 시간과 날짜 ===== */
window.VAMOS.chapters.push({
  id: 'times', part: 'basics', no: 7, emoji: '🕰️',
  ko: '시간과 날짜', es: "L'ora e le date", en: 'Times & Dates',
  widget: 'clock',
  scene: '내일 피렌체행 기차를 타야 하고, 베로나 아레나의 오페라 공연도 예약하고 싶어요. 시각을 묻고 답하고, 요일·월·날짜와 어제·내일을 말하는 법을 익혀요.',
  goals: ['지금 몇 시인지 묻고 답할 수 있다', '요일·월·날짜를 말할 수 있다', '오늘·내일·지난주 등 시간 표현으로 일정을 말할 수 있다'],
  phrases: [
    {es: 'Che ore sono?', ko: '몇 시예요?', pr: '께 오레 소노', mk: 'qa', ans: {es: 'Sono le tre e un quarto.', ko: '3시 15분이에요.'}},
    {es: "È l'una.", ko: '1시예요.', pr: '에 루나'},
    {es: 'Sono le otto e mezza.', ko: '8시 반이에요.', pr: '소노 레 옷또 에 멧짜'},
    {es: 'Sono le dieci meno un quarto.', ko: '10시 15분 전이에요.(9:45)', pr: '소노 레 디에치 메노 운 꽈르또'},
    {es: 'A che ora parte il treno?', ko: '기차가 몇 시에 출발해요?', pr: '아 께 오라 빠르떼 일 뜨레노', mk: 'qa', ans: {es: 'Alle nove di mattina.', ko: '오전 9시에요.'}},
    {es: 'Che giorno è oggi?', ko: '오늘 무슨 요일이에요?', pr: '께 조르노 에 옷지'},
    {es: 'Oggi è il dodici ottobre.', ko: '오늘은 10월 12일이에요.', pr: '옷지 에 일 도디치 옷또브레'},
    {es: 'domani mattina', ko: '내일 아침', pr: '도마니 맛띠나', mk: 'short'},
    {es: 'Dal lunedì al venerdì', ko: '월요일~금요일', pr: '달 루네디 알 베네르디', mk: 'look'},
    {es: 'la settimana scorsa', ko: '지난주', pr: '라 셋띠마나 스꼬르사'},
    {es: 'Il treno è in ritardo.', ko: '기차가 지연되고 있습니다.', pr: '일 뜨레노 에 인 리따르도', mk: 'listen'},
    {es: 'Subito!', ko: '지금 당장! / 곧바로!', pr: '수비또', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: "1시만 \"È l'una\", 나머지는 \"Sono le + 숫자\"예요. 15분은 e un quarto, 30분은 e mezza(또는 e mezzo), …분 전은 meno를 씁니다. 정오는 mezzogiorno, 자정은 mezzanotte예요."},
    {mk: 'lang', ko: '요일과 월 이름은 소문자로 써요(lunedì, ottobre). 날짜는 "il + 숫자 + 월"로 말하고, 1일만 서수를 써서 il primo maggio(5월 1일)라고 합니다.'},
    {mk: 'culture', ko: '기차·공연 시간표는 24시간제(ore 20:30)로 표기돼요. 이탈리아의 점심은 보통 12시 반~2시 반, 저녁은 7시 반 이후라 식당 영업시간을 꼭 확인하세요.'}
  ],
  vocab: [
    {es: "l'ora", ko: '시간·시각'}, {es: 'il minuto', ko: '분'}, {es: 'il giorno', ko: '날·하루'},
    {es: 'la settimana', ko: '주'}, {es: 'il mese', ko: '달·월'}, {es: "l'anno", ko: '해·년'},
    {es: 'la mattina', ko: '아침·오전'}, {es: 'il pomeriggio', ko: '오후'}, {es: 'la sera', ko: '저녁'},
    {es: 'la notte', ko: '밤'}, {es: 'il fine settimana', ko: '주말'}
  ],
  quiz: [
    {q: '"Sono le quattro e mezza."는 몇 시?', opts: ['4:15', '4:30', '4:45', '3:30'], a: 1, ex: 'e mezza = 30분.'},
    {q: '1:00을 올바르게 말한 것은?', opts: ['Sono le una.', "Sono l'una.", "È l'una.", 'È le una.'], a: 2, ex: "1시만 단수: È l'una."},
    {q: '"Sono le sette meno un quarto."는?', opts: ['7:15', '7:45', '6:15', '6:45'], a: 3, ex: '7시 15분 전 = 6시 45분.'},
    {q: '"내일 아침"은 이탈리아어로?', opts: ['domani mattina', 'ieri sera', 'oggi pomeriggio', 'la mattina scorsa'], a: 0, ex: 'domani(내일) + mattina(아침).'},
    {q: '역 전광판에 "in ritardo"가 떴다. 의미는?', opts: ['정시', '지연', '취소', '탑승 중'], a: 1, ex: 'ritardo = 지연. 정시는 in orario, 취소는 cancellato.'}
  ],
  poll: {q: '여행 중 나는 어떤 타입?', opts: ['🌅 아침형 (8시 전 출발)', '☀️ 느긋한 오전형', '🌇 오후 활동형', '🌙 밤이 진짜 여행', '🍹 아페리티보 시간이 최고']},
  write: {prompt: '내일 일정을 시간과 함께 써 보세요.', pattern: 'Domani alle ___ vado a ___.', hint: '시간(dieci, tre e mezza…) + 할 일(visitare, mangiare…)', example: 'Domani alle dieci vado a visitare gli Uffizi.'},
  dialog: { title: '기차역 매표소에서 시간 확인', lines: [
    {who: 'npc', es: 'Buonasera. Dove va?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'A Firenze. A che ora parte il prossimo treno?', ko: '피렌체요. 다음 기차는 몇 시에 출발해요?', ok: true},
      {es: 'Oggi è lunedì.', ko: '오늘은 월요일이에요.', ok: false, why: '목적지를 물었는데 요일을 답했어요.'},
      {es: 'Sono le tre.', ko: '3시예요.', ok: false, why: '목적지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Parte alle cinque e un quarto e arriva alle sei e mezza.', ko: '5시 15분에 출발해서 6시 반에 도착해요.'},
    {who: 'me', opts: [
      {es: 'Alle cinque meno un quarto?', ko: '4시 45분이요?', ok: false, why: 'e un quarto(15분 후)와 meno un quarto(15분 전)를 혼동했어요.'},
      {es: "Perfetto. E domani mattina c'è un treno?", ko: '좋아요. 그럼 내일 아침에도 기차 있어요?', ok: true}
    ]},
    {who: 'npc', es: "Sì, domani ce n'è uno alle otto e un altro alle dieci.", ko: '네, 내일 8시에 하나, 10시에 하나 있어요.'},
    {who: 'me', opts: [
      {es: 'La settimana scorsa, per favore.', ko: '지난주 걸로 주세요.', ok: false, why: '과거의 기차표는 살 수 없어요!'},
      {es: 'Domani è domenica.', ko: '내일은 일요일이에요.', ok: false, why: '어떤 기차로 할지 선택해야 해요.'},
      {es: 'Un biglietto per domani alle dieci, per favore.', ko: '내일 10시 표 한 장 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Ecco a Lei. Binario tre. Buon viaggio!', ko: '여기 있습니다. 3번 승강장이에요. 좋은 여행 되세요!'}
  ]}
});
