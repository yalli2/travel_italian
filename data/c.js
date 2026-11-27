window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 19. 사람 만나기 ───────── */
window.VAMOS.chapters.push({
  id: "meeting", part: "social", no: 19, emoji: "🤝",
  ko: "사람 만나기", es: "Conoscere gente", en: "Meeting People",
  scene: "로마 호스텔의 공용 주방에서 파스타를 삶다가 다른 여행자를 처음 만났어요. 인사하고 이름·출신·직업을 주고받으며 자연스럽게 대화를 이어가 보세요.",
  goals: ["시간과 상대에 맞게 인사하고 작별 인사할 수 있다", "이름·출신·나이·직업을 묻고 답할 수 있다", "tu(친근한 말)와 Lei(존칭)를 구분해 쓸 수 있다"],
  phrases: [
    {es: "Ciao! Come va?", ko: "안녕! 어떻게 지내?", pr: "차오! 꼬메 바", mk: "short"},
    {es: "Buongiorno.", ko: "안녕하세요. (오전~이른 오후 인사)", pr: "본조르노"},
    {es: "Come ti chiami?", ko: "이름이 뭐야? (친근하게)", pr: "꼬메 띠 끼아미", mk: "qa", ans: {es: "Mi chiamo Minji. E tu?", ko: "나는 민지야. 너는?"}},
    {es: "Piacere!", ko: "반가워요!", pr: "삐아체레", mk: "short"},
    {es: "Di dove sei?", ko: "어디서 왔어?", pr: "디 도베 세이", mk: "qa", ans: {es: "Sono coreana, di Seul.", ko: "한국 사람이야, 서울에서 왔어. (여성)"}},
    {es: "Che lavoro fai?", ko: "무슨 일 해?", pr: "께 라보로 파이", mk: "listen"},
    {es: "Lavoro in un'azienda informatica.", ko: "IT 회사에서 일해요.", pr: "라보로 인 우나지엔다 인포르마띠까"},
    {es: "Quanti anni hai?", ko: "몇 살이야?", pr: "꽌띠 안니 아이", mk: "listen"},
    {es: "Sei sposato? / Sei sposata?", ko: "결혼했어? (남성에게 / 여성에게)", pr: "세이 스뽀자또 / 세이 스뽀자따"},
    {es: "Ti presento la mia amica Giulia.", ko: "내 친구 줄리아를 소개할게.", pr: "띠 쁘레젠또 라 미아 아미까 줄리아"},
    {es: "Ci vediamo!", ko: "또 보자!", pr: "치 베디아모", mk: "short"},
    {es: "Signore / Signora / Signorina", ko: "~씨, ~님 (남성 / 여성 / 젊은 미혼 여성)", pr: "신뇨레 / 신뇨라 / 신뇨리나", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "이탈리아어의 '너'는 tu, 격식 있는 '당신'은 Lei예요. 또래 여행자끼리는 바로 tu로 말하지만, 처음 보는 어른·직원에게는 Lei를 쓰세요. Come ti chiami?(친근) ↔ Come si chiama?(정중)."},
    {mk: "culture", ko: "친한 사이에서는 양 볼에 가볍게 볼 인사(due baci)를 나누지만, 처음 만나는 자리에서는 악수가 더 일반적이에요. Ciao는 만날 때도 헤어질 때도 쓰는 친근한 인사이고, 처음 보는 어른에게는 Buongiorno·Buonasera가 안전해요."},
    {mk: "lang", ko: "Buongiorno는 대략 점심 무렵까지, Buonasera는 오후 늦게부터 써요. 형용사는 말하는 사람의 성별에 맞춰요: 남성은 Sono coreano, 여성은 Sono coreana."}
  ],
  vocab: [
    {es: "il nome", ko: "이름"}, {es: "il cognome", ko: "성"}, {es: "l'età (f)", ko: "나이"},
    {es: "il lavoro", ko: "일, 직업"}, {es: "lo studente / la studentessa", ko: "학생 (남/여)"}, {es: "la famiglia", ko: "가족"},
    {es: "il fratello / la sorella", ko: "형제 / 자매"}, {es: "il marito / la moglie", ko: "남편 / 아내"}, {es: "il paese", ko: "나라, 마을"},
    {es: "la città", ko: "도시"}, {es: "l'amico / l'amica", ko: "친구 (남/여)"}, {es: "il viaggiatore", ko: "여행자"}
  ],
  quiz: [
    {q: "처음 만난 나이 지긋한 호텔 지배인에게 이름을 물을 때 알맞은 표현은?", opts: ["Come ti chiami?", "Come si chiama?", "Chi sei tu?", "Ehi, come va?"], a: 1, ex: "어른·공식 상황에서는 Lei 형태(si chiama)가 정중해요."},
    {q: "'Di dove sei?'에 대한 알맞은 대답은?", opts: ["Ho trent'anni.", "Mi chiamo Jun.", "Sono di Seul, in Corea.", "Faccio l'insegnante."], a: 2, ex: "출신을 물었으니 'Sono di + 도시'로 답해요."},
    {q: "'Ciao'를 쓰기 알맞은 상황은?", opts: ["친구를 만날 때와 헤어질 때 모두", "처음 보는 은행 지점장에게", "공식 회의를 시작할 때", "교수님께 보내는 이메일 첫머리"], a: 0, ex: "Ciao는 친근한 사이에서 만남·작별 모두에 써요."},
    {q: "'Che lavoro fai?'는 무엇을 묻는 질문일까요?", opts: ["나이", "취미", "직업", "주소"], a: 2, ex: "lavoro = 일, 직업."},
    {q: "'Ho 28 anni.'의 뜻은?", opts: ["28일에 떠나요.", "28년째 일해요.", "형제가 28명이에요.", "저는 28살이에요."], a: 3, ex: "이탈리아어는 나이를 avere(가지다) 동사로 말해요."}
  ],
  poll: {q: "여행지에서 처음 만난 사람과 가장 먼저 나누는 이야기는?", opts: ["🌍 어디서 왔는지", "🗺️ 여행 일정", "🍝 맛집 정보", "💼 하는 일", "📸 서로 사진 찍어 주기"]},
  write: {prompt: "자기소개 문장을 완성해 보세요.", pattern: "Mi chiamo ___ e sono di ___.", hint: "이름 + 도시 (Seul, Busan, Daegu…)", example: "Mi chiamo Minji e sono di Busan."},
  dialog: { title: "로마 호스텔 주방에서 첫 만남", lines: [
    {who: "npc", es: "Ciao! Anche tu cucini la pasta?", ko: "안녕! 너도 파스타 만들어?"},
    {who: "me", opts: [
      {es: "Ciao! Sì, spaghetti al pomodoro. Mi chiamo Minji.", ko: "안녕! 응, 토마토 스파게티. 나는 민지야.", ok: true},
      {es: "Buonanotte, signore.", ko: "안녕히 주무세요, 선생님.", ok: false, why: "잠자리 인사인 데다 또래 여행자에게 너무 격식 있어요."}
    ]},
    {who: "npc", es: "Piacere, io sono Luca. Di dove sei?", ko: "반가워, 나는 루카야. 어디서 왔어?"},
    {who: "me", opts: [
      {es: "Ho ventisei anni.", ko: "스물여섯 살이야.", ok: false, why: "나이가 아니라 출신을 물었어요."},
      {es: "Sono coreana, di Seul. E tu?", ko: "한국 사람이야, 서울에서 왔어. 너는?", ok: true},
      {es: "Sono stanca.", ko: "나 피곤해.", ok: false, why: "질문에 대한 답이 아니에요."}
    ]},
    {who: "npc", es: "Io sono di Bologna. Sei qui in vacanza?", ko: "나는 볼로냐 출신이야. 여기 휴가 온 거야?"},
    {who: "me", opts: [
      {es: "Lavoro in banca a Bologna.", ko: "볼로냐 은행에서 일해.", ok: false, why: "볼로냐 출신은 상대방이에요. 휴가 중인지 물었어요."},
      {es: "Sì, sono in vacanza per due settimane.", ko: "응, 2주 동안 휴가야.", ok: true}
    ]},
    {who: "npc", es: "Che bello! E che lavoro fai in Corea?", ko: "좋겠다! 한국에서는 무슨 일 해?"},
    {who: "me", opts: [
      {es: "Sono di Corea.", ko: "한국에서 왔어.", ok: false, why: "출신은 이미 말했어요. 직업을 물었어요."},
      {es: "Ho fame.", ko: "배고파.", ok: false, why: "질문과 상관없는 대답이에요."},
      {es: "Lavoro in un'azienda informatica. E tu?", ko: "IT 회사에서 일해. 너는?", ok: true}
    ]},
    {who: "npc", es: "Io studio medicina. Senti, stasera mangiamo insieme?", ko: "나는 의학 공부해. 있잖아, 오늘 저녁 같이 먹을래?"},
    {who: "me", opts: [
      {es: "Volentieri! Ci vediamo dopo!", ko: "좋아! 이따 봐!", ok: true},
      {es: "Piacere, mi chiamo Minji.", ko: "반가워, 나는 민지야.", ok: false, why: "자기소개는 이미 했어요. 초대에 대답해요."}
    ]}
  ]}
});

/* ───────── 20. 관심사 ───────── */
window.VAMOS.chapters.push({
  id: "interests", part: "social", no: 20, emoji: "🎨",
  ko: "관심사", es: "Interessi", en: "Interests",
  scene: "대학 도시 볼로냐의 언어교환 모임에 참석했어요. 취미·음악·영화·요리 이야기를 나누며 공통 관심사를 찾아보세요.",
  goals: ["취미와 여가 활동을 묻고 답할 수 있다", "piacere 동사로 좋아하는 것·싫어하는 것을 말할 수 있다", "상대의 말에 '나도 / 나는 아니야'로 맞장구칠 수 있다"],
  phrases: [
    {es: "Che cosa fai nel tempo libero?", ko: "여가 시간에 뭐 해?", pr: "께 꼬자 파이 넬 뗌뽀 리베로", mk: "qa", ans: {es: "Mi piace leggere e fare trekking.", ko: "책 읽기랑 트레킹을 좋아해."}},
    {es: "Mi piace molto la musica.", ko: "음악을 정말 좋아해요.", pr: "미 삐아체 몰또 라 무지까"},
    {es: "Mi piacciono i film italiani.", ko: "이탈리아 영화를 좋아해요.", pr: "미 삐아쵸노 이 필름 이딸리아니"},
    {es: "Che genere di musica ascolti?", ko: "어떤 장르의 음악을 들어?", pr: "께 제네레 디 무지까 아스꼴띠"},
    {es: "Suoni uno strumento?", ko: "악기 연주해?", pr: "수오니 우노 스뜨루멘또", mk: "qa", ans: {es: "Sì, suono la chitarra da dieci anni.", ko: "응, 10년째 기타를 쳐."}},
    {es: "Il mio cantante preferito è Andrea Bocelli.", ko: "내가 제일 좋아하는 가수는 안드레아 보첼리야.", pr: "일 미오 깐딴떼 쁘레페리또 에 안드레아 보첼리"},
    {es: "Hai mai visto un film di Fellini?", ko: "펠리니 영화 본 적 있어?", pr: "아이 마이 비스또 운 필름 디 펠리니"},
    {es: "Anche a me!", ko: "나도 (좋아해)!", pr: "안께 아 메", mk: "short"},
    {es: "A me no.", ko: "나는 아니야. (안 좋아해)", pr: "아 메 노", mk: "short"},
    {es: "Non mi piace per niente.", ko: "전혀 안 좋아해요.", pr: "논 미 삐아체 뻬르 니엔떼"},
    {es: "Corso di cucina – iscrizioni aperte", ko: "요리 강좌 – 등록 중 (포스터)", pr: "꼬르소 디 꾸치나 – 이스끄리치오니 아뻬르떼", mk: "look"},
    {es: "Sono appassionata di opera lirica.", ko: "저는 오페라를 무척 좋아해요. (여성)", pr: "소노 아빠씨오나따 디 오뻬라 리리까", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "piacere는 '~이 나에게 즐거움을 주다'라는 구조예요. 좋아하는 대상이 단수·동사원형이면 mi piace, 복수면 mi piacciono를 써요. Mi piace il calcio. / Mi piace cucinare. / Mi piacciono i gatti."},
    {mk: "lang", ko: "맞장구 공식: 상대가 '좋아해'라고 하면 Anche a me(나도) / A me no(나는 아니야), '안 좋아해'라고 하면 Neanche a me(나도 안 좋아해) / A me sì(나는 좋아해)라고 답해요."},
    {mk: "culture", ko: "볼로냐는 유럽에서 가장 오래된 대학 중 하나가 있는 대학 도시라 젊은 층이 많고, 언어교환(tandem) 모임도 활발해요. 이탈리아 사람들은 음식·축구·가족 이야기를 특히 즐기니 대화 주제로 좋아요."}
  ],
  vocab: [
    {es: "il tempo libero", ko: "여가 시간"}, {es: "l'hobby (m)", ko: "취미"}, {es: "la musica", ko: "음악"},
    {es: "il film", ko: "영화"}, {es: "il libro", ko: "책"}, {es: "la cucina", ko: "요리, 부엌"},
    {es: "la pittura", ko: "그림 그리기"}, {es: "la fotografia", ko: "사진"}, {es: "il ballo", ko: "춤"},
    {es: "la chitarra", ko: "기타"}, {es: "la mostra", ko: "전시회"}, {es: "il videogioco", ko: "비디오 게임"}
  ],
  quiz: [
    {q: "'나는 고양이를 좋아해'를 바르게 말한 것은?", opts: ["Mi piace i gatti.", "Io piaccio i gatti.", "Mi piacciono i gatti.", "Mi piacciono il gatto."], a: 2, ex: "좋아하는 대상이 복수(i gatti)이므로 piacciono."},
    {q: "친구가 'Mi piace il jazz.'라고 했을 때, 나도 좋아한다면?", opts: ["Anche a me!", "Neanche a me.", "A me no.", "Anch'io no."], a: 0, ex: "긍정 문장에 동의할 때는 Anche a me."},
    {q: "친구가 'Non mi piace il calcio.'라고 했을 때, 나는 좋아한다면?", opts: ["Anche a me!", "Neanche a me.", "Mi dispiace.", "A me sì!"], a: 3, ex: "부정 문장에 반대 의견일 때는 A me sì."},
    {q: "'Suoni uno strumento?'는 무엇을 묻나요?", opts: ["노래를 부르는지", "악기를 연주하는지", "음악을 듣는지", "춤을 추는지"], a: 1, ex: "suonare = (악기를) 연주하다, 울리다."},
    {q: "'il tempo libero'의 뜻은?", opts: ["무료 시간", "날씨", "여가 시간", "자유 여행"], a: 2, ex: "libero = 자유로운, 비어 있는. 여기서는 '쉬는 시간'."}
  ],
  poll: {q: "이탈리아에서 꼭 해 보고 싶은 취미 체험은?", opts: ["🍝 파스타 만들기 수업", "🎭 오페라 관람", "🎨 미술관 스케치", "🚴 토스카나 자전거 여행", "📷 골목 사진 산책"]},
  write: {prompt: "내가 좋아하는 것을 piacere로 말해 보세요.", pattern: "Mi piace ___ e mi piacciono ___.", hint: "단수·동사원형 + 복수 명사 (cucinare / i film coreani…)", example: "Mi piace cucinare e mi piacciono i film coreani."},
  dialog: { title: "언어교환 모임에서 취미 이야기", lines: [
    {who: "npc", es: "Allora, che cosa fai nel tempo libero?", ko: "그래서, 여가 시간엔 뭐 해?"},
    {who: "me", opts: [
      {es: "Ho trent'anni.", ko: "서른 살이야.", ok: false, why: "나이가 아니라 취미를 물었어요."},
      {es: "Mi piace molto cucinare e ascoltare musica.", ko: "요리랑 음악 듣는 걸 정말 좋아해.", ok: true}
    ]},
    {who: "npc", es: "Davvero? Anche a me! Che genere di musica ascolti?", ko: "정말? 나도야! 어떤 음악 들어?"},
    {who: "me", opts: [
      {es: "Mi piacciono il K-pop e l'opera.", ko: "케이팝이랑 오페라를 좋아해.", ok: true},
      {es: "Suono la pizza.", ko: "나는 피자를 연주해.", ok: false, why: "suonare는 악기에 쓰는 동사예요. 피자는 연주할 수 없어요."},
      {es: "A me no.", ko: "나는 아니야.", ok: false, why: "좋아하는 장르를 물었는데 동의하지 않는다고만 했어요."}
    ]},
    {who: "npc", es: "L'opera! Allora devi andare al Teatro Comunale qui a Bologna.", ko: "오페라! 그럼 여기 볼로냐 시립극장에 꼭 가 봐야 해."},
    {who: "me", opts: [
      {es: "Non mi piace per niente il teatro.", ko: "극장은 전혀 안 좋아해.", ok: false, why: "방금 오페라를 좋아한다고 했으니 앞뒤가 맞지 않아요."},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "식당에서 쓰는 말이에요."},
      {es: "Che bella idea! Ci vado questo fine settimana.", ko: "좋은 생각이다! 이번 주말에 가 볼게.", ok: true}
    ]},
    {who: "npc", es: "E il calcio? Ti piace?", ko: "축구는? 좋아해?"},
    {who: "me", opts: [
      {es: "Sì, mi piacciono il calcio.", ko: "응, 축구 좋아해.", ok: false, why: "il calcio는 단수라 mi piace가 맞아요."},
      {es: "Sì, mi piace, ma lo guardo solo in TV.", ko: "응, 좋아해. 그런데 TV로만 봐.", ok: true}
    ]},
    {who: "npc", es: "Allora domenica guardiamo la partita insieme!", ko: "그럼 일요일에 같이 경기 보자!"}
  ]}
});

/* ───────── 21. 감정과 의견 ───────── */
window.VAMOS.chapters.push({
  id: "feelings", part: "social", no: 21, emoji: "😊", widget: "feelings",
  ko: "감정과 의견", es: "Sentimenti e opinioni", en: "Feelings & Opinions",
  scene: "하루 종일 시에나의 언덕길을 걸어 다닌 뒤, 함께 투어한 사람들과 캄포 광장의 카페에 앉았어요. 오늘의 기분과 감상을 이탈리아어로 정확하게 나눠 보세요.",
  goals: ["기쁨·피곤함·감동 등 감정을 표현할 수 있다", "secondo me, penso che로 의견을 말할 수 있다", "동의·반대·'상황에 따라 달라'를 부드럽게 말할 수 있다"],
  phrases: [
    {es: "Come ti senti?", ko: "기분이 어때?", pr: "꼬메 띠 센띠", mk: "qa", ans: {es: "Sono stanco, ma molto felice.", ko: "피곤하지만 정말 행복해. (남성)"}},
    {es: "Sono molto contenta!", ko: "정말 기뻐요! (여성)", pr: "소노 몰또 꼰뗀따"},
    {es: "Sono stanchissimo.", ko: "완전 피곤해요. (남성)", pr: "소노 스딴끼씨모"},
    {es: "Che emozione!", ko: "정말 감동이에요!", pr: "께 에모치오네", mk: "short"},
    {es: "Secondo me, Siena è più bella di Firenze.", ko: "내 생각엔 시에나가 피렌체보다 더 아름다워.", pr: "세꼰도 메, 시에나 에 삐우 벨라 디 피렌체"},
    {es: "Che ne pensi?", ko: "넌 어떻게 생각해?", pr: "께 네 뻰시", mk: "qa", ans: {es: "Penso che tu abbia ragione.", ko: "네 말이 맞는 것 같아."}},
    {es: "Sono d'accordo.", ko: "동의해요.", pr: "소노 다꼬르도", mk: "short"},
    {es: "Non sono d'accordo.", ko: "동의하지 않아요.", pr: "논 소노 다꼬르도"},
    {es: "Dipende.", ko: "상황에 따라 달라요.", pr: "디뻰데"},
    {es: "Mi ha colpito molto il Duomo.", ko: "대성당이 정말 인상 깊었어요.", pr: "미 아 꼴삐또 몰또 일 두오모"},
    {es: "Mi manca un po' la Corea.", ko: "한국이 조금 그리워요.", pr: "미 망까 운 뽀 라 꼬레아"},
    {es: "Ti vedo un po' giù. Tutto bene?", ko: "좀 기운 없어 보이네. 괜찮아?", pr: "띠 베도 운 뽀 주. 뚜또 베네", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "감정 형용사는 말하는 사람의 성별에 맞춰요: 남성은 stanco·contento, 여성은 stanca·contenta. '아주 ~하다'는 -issimo/-issima를 붙여 stanchissimo(완전 피곤한), bellissima(너무 아름다운)처럼 강조해요."},
    {mk: "lang", ko: "의견을 말할 때는 Secondo me(내 생각엔)가 가장 쉬워요. Penso che…(~라고 생각해) 뒤에는 원래 접속법이 오지만, 회화 초보라면 Secondo me + 평서문으로 충분해요."},
    {mk: "culture", ko: "이탈리아 사람들은 감정을 손짓과 표정으로 풍부하게 표현하고, 토론할 때 목소리가 커지기도 해요. 화난 게 아니라 대화를 즐기는 경우가 많으니 당황하지 말고 자기 의견을 말해 보세요."}
  ],
  vocab: [
    {es: "felice", ko: "행복한"}, {es: "contento / contenta", ko: "기쁜, 만족한"}, {es: "stanco / stanca", ko: "피곤한"},
    {es: "nervoso / nervosa", ko: "긴장한, 초조한"}, {es: "tranquillo / tranquilla", ko: "차분한"}, {es: "confuso / confusa", ko: "혼란스러운"},
    {es: "emozionato / emozionata", ko: "설레는, 감격한"}, {es: "triste", ko: "슬픈"}, {es: "arrabbiato / arrabbiata", ko: "화난"},
    {es: "l'opinione (f)", ko: "의견"}, {es: "d'accordo", ko: "동의하는"}, {es: "la nostalgia", ko: "향수, 그리움"}
  ],
  quiz: [
    {q: "여성인 내가 '나 피곤해'라고 할 때?", opts: ["Sono stanco.", "Sono stanca.", "Ho stanca.", "Sto stanchi."], a: 1, ex: "여성 화자는 -a 형태 stanca를 써요."},
    {q: "'Secondo me'의 뜻은?", opts: ["내 다음에", "나와 함께", "나를 위해", "내 생각엔"], a: 3, ex: "secondo = ~에 따르면. secondo me = 나에 따르면, 내 생각엔."},
    {q: "'Dipende.'는 언제 쓰나요?", opts: ["상황에 따라 다르다고 할 때", "강하게 반대할 때", "고마움을 표현할 때", "사과할 때"], a: 0, ex: "dipendere = ~에 달려 있다."},
    {q: "'정말 아름다워!'를 강조해서 말하면?", opts: ["È bellina!", "È bello poco!", "È bellissima!", "È più bella!"], a: 2, ex: "-issimo/-issima를 붙이면 '아주, 최고로'라는 뜻이 돼요."},
    {q: "'Mi manca la Corea.'의 뜻은?", opts: ["한국이 부족해요.", "한국에 가고 싶지 않아요.", "한국을 잃어버렸어요.", "한국이 그리워요."], a: 3, ex: "mancare a qualcuno = 누구에게 ~이 그립다(없어서 아쉽다)."}
  ],
  poll: {q: "여행 중 가장 자주 드는 감정은?", opts: ["😍 설렘", "😴 피로", "🤩 감동", "😅 당황", "🥲 집 생각"]},
  write: {prompt: "오늘 여행에 대한 의견을 말해 보세요.", pattern: "Secondo me, ___ è più ___ di ___.", hint: "도시·음식 + 형용사(bello, buono, interessante) + 비교 대상", example: "Secondo me, la pizza di Napoli è più buona di quella di Roma."},
  dialog: { title: "시에나 캄포 광장 카페에서 감상 나누기", lines: [
    {who: "npc", es: "Allora, come ti senti dopo questa giornata?", ko: "그래서, 오늘 하루 보내고 기분이 어때?"},
    {who: "me", opts: [
      {es: "Sono stanchissima, ma molto felice!", ko: "완전 피곤한데 정말 행복해!", ok: true},
      {es: "Sono di Seul.", ko: "서울에서 왔어.", ok: false, why: "출신이 아니라 기분을 물었어요."},
      {es: "Ho venti euro.", ko: "20유로 있어.", ok: false, why: "기분을 표현하는 말이 아니에요."}
    ]},
    {who: "npc", es: "Anch'io! Che cosa ti è piaciuto di più?", ko: "나도! 뭐가 제일 좋았어?"},
    {who: "me", opts: [
      {es: "Non sono d'accordo.", ko: "동의하지 않아.", ok: false, why: "상대가 의견을 낸 게 아니라 질문을 했어요."},
      {es: "Mi ha colpito molto il Duomo. Che emozione!", ko: "대성당이 정말 인상 깊었어. 너무 감동적이야!", ok: true}
    ]},
    {who: "npc", es: "Secondo me, Siena è più bella di Firenze. Che ne pensi?", ko: "내 생각엔 시에나가 피렌체보다 더 예뻐. 넌 어떻게 생각해?"},
    {who: "me", opts: [
      {es: "Mi chiamo Minji.", ko: "내 이름은 민지야.", ok: false, why: "의견을 물었어요."},
      {es: "Mah, dipende. Firenze ha più musei, ma Siena è più tranquilla.", ko: "음, 경우에 따라 다르지. 피렌체는 박물관이 더 많고, 시에나는 더 조용해.", ok: true},
      {es: "Sono d'accordo con il cameriere.", ko: "웨이터 말에 동의해.", ok: false, why: "웨이터는 아무 말도 하지 않았어요. 상대 의견에 답해요."}
    ]},
    {who: "npc", es: "Hai ragione. E domani? Sei nervosa per il viaggio a Roma?", ko: "맞아. 내일은? 로마 가는 거 긴장돼?"},
    {who: "me", opts: [
      {es: "Un po', ma sono soprattutto emozionata!", ko: "조금. 하지만 무엇보다 설레!", ok: true},
      {es: "Sì, sono un treno.", ko: "응, 나는 기차야.", ok: false, why: "말이 되지 않는 문장이에요."}
    ]},
    {who: "npc", es: "Brava! Allora brindiamo a Roma!", ko: "좋아! 그럼 로마를 위해 건배하자!"}
  ]}
});

/* ───────── 22. 외출·약속 ───────── */
window.VAMOS.chapters.push({
  id: "goingout", part: "social", no: 22, emoji: "🌃",
  ko: "외출·약속", es: "Uscire", en: "Going Out",
  scene: "밀라노에서 사귄 현지 친구가 오늘 저녁 나빌리오 운하 쪽으로 아페리티보를 하러 가자고 해요. 갈 곳을 정하고, 초대에 응하거나 거절하고, 만날 시간과 장소를 약속해 보세요.",
  goals: ["오늘 저녁 계획을 묻고 제안할 수 있다", "초대를 수락하거나 정중하게 거절할 수 있다", "만날 시간과 장소를 정할 수 있다"],
  phrases: [
    {es: "Che fai stasera?", ko: "오늘 저녁에 뭐 해?", pr: "께 파이 스따세라", mk: "qa", ans: {es: "Niente di speciale. Perché?", ko: "별일 없어. 왜?"}},
    {es: "Andiamo a fare un aperitivo?", ko: "아페리티보 하러 갈래?", pr: "안디아모 아 파레 운 아뻬리띠보"},
    {es: "Volentieri!", ko: "기꺼이! (좋아!)", pr: "볼렌띠에리", mk: "short"},
    {es: "Mi dispiace, stasera non posso.", ko: "미안, 오늘 저녁은 안 돼.", pr: "미 디스삐아체, 스따세라 논 뽀쏘"},
    {es: "A che ora ci vediamo?", ko: "몇 시에 만날까?", pr: "아 께 오라 치 베디아모", mk: "qa", ans: {es: "Alle sette davanti al Duomo.", ko: "7시에 두오모 앞에서."}},
    {es: "Dove ci incontriamo?", ko: "어디서 만날까?", pr: "도베 치 인꼰뜨리아모"},
    {es: "Conosci un bel locale?", ko: "괜찮은 가게 알아?", pr: "꼬노쉬 운 벨 로깔레"},
    {es: "C'è un concerto stasera?", ko: "오늘 밤에 공연 있어?", pr: "체 운 꼰체르또 스따세라"},
    {es: "Facciamo un'altra volta?", ko: "다음에 할까?", pr: "파치아모 우날뜨라 볼따"},
    {es: "Offro io!", ko: "내가 살게!", pr: "오프로 이오", mk: "short"},
    {es: "Ingresso libero", ko: "입장 무료 (포스터)", pr: "인그레쏘 리베로", mk: "look"},
    {es: "Passo a prenderti alle otto.", ko: "8시에 너 데리러 갈게.", pr: "빠쏘 아 쁘렌데르띠 알레 오또", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아의 저녁 식사는 보통 8시 이후로 한국보다 늦어요. 그 전에 친구들과 가볍게 한잔하며 안주를 곁들이는 아페리티보(aperitivo)가 밀라노에서 특히 유명하고, 식사 후에는 동네를 천천히 걷는 산책(passeggiata)을 즐기기도 해요."},
    {mk: "lang", ko: "'각자 내자'는 pagare alla romana(로마식으로 내기), '반반 내자'는 facciamo a metà라고 해요. 친구가 Offro io!(내가 살게)라고 하면 다음에 Stavolta offro io!(이번엔 내가 살게)로 갚아 보세요."},
    {mk: "lang", ko: "초대를 거절할 때는 Mi dispiace(미안해) + 이유 + Facciamo un'altra volta?(다음에 할까?)를 붙이면 부드러워요. 단칼에 No만 말하면 차갑게 들려요."}
  ],
  vocab: [
    {es: "stasera", ko: "오늘 저녁"}, {es: "l'aperitivo (m)", ko: "식전 한잔, 아페리티보"}, {es: "il locale", ko: "(술집·클럽 등) 가게"},
    {es: "il concerto", ko: "콘서트, 공연"}, {es: "la discoteca", ko: "클럽"}, {es: "il cinema", ko: "영화관"},
    {es: "il teatro", ko: "극장"}, {es: "l'invito (m)", ko: "초대"}, {es: "la passeggiata", ko: "산책"},
    {es: "la serata", ko: "저녁 시간, 저녁 모임"}, {es: "il biglietto", ko: "표, 티켓"}, {es: "il fine settimana", ko: "주말"}
  ],
  quiz: [
    {q: "'오늘 저녁에 뭐 해?'를 이탈리아어로?", opts: ["Che fai domani?", "Che fai stasera?", "Che ora è?", "Dove sei stato?"], a: 1, ex: "stasera = 오늘 저녁 (questa sera의 줄임)."},
    {q: "초대를 정중하게 거절하는 표현은?", opts: ["Offro io!", "Volentieri!", "Va bene, andiamo!", "Mi dispiace, stasera non posso."], a: 3, ex: "Mi dispiace + non posso로 부드럽게 거절해요."},
    {q: "'pagare alla romana'의 뜻은?", opts: ["각자 계산하기", "로마 화폐로 내기", "한 사람이 다 내기", "카드로 내기"], a: 0, ex: "'로마식으로 내다' = 각자 몫을 나눠 내다."},
    {q: "'A che ora ci vediamo?'에 대한 알맞은 대답은?", opts: ["Davanti al Duomo.", "Con Marco.", "Alle otto.", "In metro."], a: 2, ex: "몇 시(a che ora)를 물었으니 시간으로 답해요."},
    {q: "포스터의 'Ingresso libero'는?", opts: ["입장 금지", "입장 무료", "출입구 개방", "자유석 없음"], a: 1, ex: "libero = 자유로운 → 공연·전시에서는 '무료 입장'."}
  ],
  poll: {q: "여행지에서 저녁 시간을 보내는 최고의 방법은?", opts: ["🍹 아페리티보", "🎶 라이브 공연", "🍝 느긋한 저녁 식사", "🌉 야경 산책", "🏨 숙소에서 휴식"]},
  write: {prompt: "친구에게 만날 시간과 장소를 제안해 보세요.", pattern: "Ci vediamo alle ___ davanti a ___.", hint: "시간(sette, otto…) + 장소(al Duomo, alla stazione…)", example: "Ci vediamo alle otto davanti alla stazione."},
  dialog: { title: "밀라노 친구와 오늘 밤 약속 잡기", lines: [
    {who: "npc", es: "Ciao! Che fai stasera?", ko: "안녕! 오늘 저녁에 뭐 해?"},
    {who: "me", opts: [
      {es: "Niente di speciale. Perché?", ko: "별일 없어. 왜?", ok: true},
      {es: "Ho fatto colazione.", ko: "아침 먹었어.", ok: false, why: "오늘 저녁 계획을 물었어요."}
    ]},
    {who: "npc", es: "Andiamo a fare un aperitivo sui Navigli?", ko: "나빌리오 운하에서 아페리티보 할래?"},
    {who: "me", opts: [
      {es: "Non mi piace l'acqua.", ko: "나는 물을 안 좋아해.", ok: false, why: "운하 근처 가게에 가자는 거지 수영하자는 게 아니에요."},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "아직 가게에 가지도 않았어요."},
      {es: "Volentieri! A che ora ci vediamo?", ko: "좋아! 몇 시에 만날까?", ok: true}
    ]},
    {who: "npc", es: "Verso le sette? Prima c'è troppa gente al lavoro.", ko: "7시쯤? 그 전엔 다들 아직 일하고 있어."},
    {who: "me", opts: [
      {es: "Perfetto. Dove ci incontriamo?", ko: "좋아. 어디서 만날까?", ok: true},
      {es: "Sono le sette.", ko: "지금 7시야.", ok: false, why: "지금 시간이 아니라 약속 시간을 정하는 중이에요."}
    ]},
    {who: "npc", es: "Alla fermata della metro Porta Genova. Poi andiamo a piedi.", ko: "포르타 제노바 지하철역에서. 그다음 걸어가자."},
    {who: "me", opts: [
      {es: "Mi dispiace, stasera non posso.", ko: "미안, 오늘 저녁은 안 돼.", ok: false, why: "이미 가겠다고 해 놓고 갑자기 거절하면 이상해요."},
      {es: "Va bene! Il primo giro lo offro io.", ko: "좋아! 첫 잔은 내가 살게.", ok: true},
      {es: "Andiamo in macchina a Roma.", ko: "차 타고 로마 가자.", ok: false, why: "근처에서 만나 걸어가기로 했어요."}
    ]},
    {who: "npc", es: "Grande! A stasera, allora!", ko: "최고! 그럼 이따 저녁에 봐!"}
  ]}
});

/* ───────── 23. 로맨스 ───────── */
window.VAMOS.chapters.push({
  id: "romance", part: "social", no: 23, emoji: "💌",
  ko: "로맨스", es: "Romanticismo", en: "Romance",
  scene: "로미오와 줄리엣의 도시 베로나에서 마음이 잘 맞는 여행자를 만났어요. 예의 바르게 커피나 산책을 제안하고, 칭찬하고, 거절할 때도 상대를 존중하는 표현을 익혀 보세요.",
  goals: ["커피·산책·식사를 예의 바르게 제안할 수 있다", "상대를 기분 좋게 하는 칭찬을 할 수 있다", "상대의 거절을 존중하고, 나도 정중하게 거절할 수 있다"],
  phrases: [
    {es: "Posso offrirti un caffè?", ko: "커피 한 잔 사도 될까요?", pr: "뽀쏘 오프리르띠 운 까페", mk: "qa", ans: {es: "Sì, con piacere!", ko: "네, 좋아요!"}},
    {es: "Sei molto simpatica.", ko: "너 정말 성격 좋다. (여성에게)", pr: "세이 몰또 심빠띠까"},
    {es: "Mi piace parlare con te.", ko: "너랑 이야기하는 게 좋아.", pr: "미 삐아체 빠를라레 꼰 떼"},
    {es: "Hai un bellissimo sorriso.", ko: "미소가 정말 예뻐.", pr: "아이 운 벨리씨모 소리조"},
    {es: "Ti va di fare una passeggiata?", ko: "산책할래?", pr: "띠 바 디 파레 우나 빠쎄자따", mk: "qa", ans: {es: "Sì, volentieri. Andiamo verso l'Arena?", ko: "응, 좋아. 아레나 쪽으로 갈까?"}},
    {es: "Mi dai il tuo numero?", ko: "연락처 알려 줄래?", pr: "미 다이 일 뚜오 누메로"},
    {es: "Ci sentiamo su WhatsApp?", ko: "왓츠앱으로 연락할까?", pr: "치 센띠아모 수 왓쌉"},
    {es: "Grazie, ma sono fidanzata.", ko: "고맙지만 나는 애인이 있어. (여성)", pr: "그라찌에, 마 소노 피단짜따"},
    {es: "No, grazie.", ko: "아니요, 괜찮아요.", pr: "노, 그라찌에", mk: "short"},
    {es: "Nessun problema, scusa!", ko: "괜찮아, 미안해! (거절을 받아들일 때)", pr: "네쑨 쁘로블레마, 스꾸자", mk: "short"},
    {es: "Casa di Giulietta", ko: "줄리엣의 집 (표지판)", pr: "까자 디 줄리에따", mk: "look"},
    {es: "Che ne dici di cenare insieme domani?", ko: "내일 같이 저녁 먹는 거 어때?", pr: "께 네 디치 디 체나레 인시에메 도마니", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "Ti amo는 연인 사이의 깊은 사랑 고백이고, 가족·친구에게 '아끼고 사랑해'라고 할 때는 Ti voglio bene를 써요. 여행에서 만난 사람에게 Ti amo는 너무 무거우니 Mi piaci(네가 좋아)부터 시작하세요."},
    {mk: "culture", ko: "베로나의 '줄리엣의 집' 근처에는 전 세계에서 편지가 모이고, 자원봉사자들이 '줄리엣' 이름으로 답장을 보내 주는 전통이 있어요. 낭만적인 도시지만, 상대가 No라고 하면 웃으며 받아들이는 것이 기본 매너예요."},
    {mk: "lang", ko: "simpatico/simpatica는 외모보다 '성격이 좋고 함께 있으면 즐거운'이라는 뜻이라 처음 칭찬하기에 부담이 없어요. 반대로 antipatico는 '비호감'이에요."}
  ],
  vocab: [
    {es: "l'appuntamento (m)", ko: "데이트, 약속"}, {es: "il ragazzo / la ragazza", ko: "남자친구 / 여자친구 (또는 소년/소녀)"}, {es: "fidanzato / fidanzata", ko: "애인이 있는, 약혼한"},
    {es: "il sorriso", ko: "미소"}, {es: "simpatico / simpatica", ko: "호감 가는, 성격 좋은"}, {es: "carino / carina", ko: "귀여운, 친절한"},
    {es: "il bacio", ko: "키스, 뽀뽀"}, {es: "l'amore (m)", ko: "사랑"}, {es: "il tramonto", ko: "노을"},
    {es: "la cena", ko: "저녁 식사"}, {es: "il messaggio", ko: "메시지"}, {es: "innamorato / innamorata", ko: "사랑에 빠진"}
  ],
  quiz: [
    {q: "여행 중 만난 사람에게 처음 커피를 제안할 때 알맞은 표현은?", opts: ["Ti amo.", "Posso offrirti un caffè?", "Dammi il caffè!", "Sei mio."], a: 1, ex: "offrire = 대접하다. 정중하고 가벼운 제안이에요."},
    {q: "가족이나 친한 친구에게 '사랑해'라고 할 때는?", opts: ["Ti voglio bene.", "Ti amo da morire.", "Mi manchi poco.", "Sei antipatico."], a: 0, ex: "Ti voglio bene는 가족·친구 사이의 애정 표현이에요."},
    {q: "'simpatica'의 뜻으로 가장 알맞은 것은?", opts: ["슬픈", "동정하는", "날씬한", "성격 좋고 호감 가는"], a: 3, ex: "영어 sympathetic(동정하는)과 뜻이 달라요."},
    {q: "상대가 'No, grazie.'라고 거절했을 때 알맞은 반응은?", opts: ["Perché no? Dai!", "Devi venire!", "Nessun problema, scusa!", "Allora ti aspetto qui."], a: 2, ex: "거절은 웃으며 존중하는 것이 매너예요."},
    {q: "'Ti va di fare una passeggiata?'는 무엇을 제안하나요?", opts: ["산책", "쇼핑", "식사", "춤"], a: 0, ex: "Ti va di + 동사원형? = ~할래?"}
  ],
  poll: {q: "이탈리아에서 가장 낭만적인 장소는?", opts: ["🌅 베로나 노을", "🚣 베네치아 곤돌라", "🌊 아말피 해안", "🌻 토스카나 들판", "⛲ 로마 트레비 분수"]},
  write: {prompt: "상대에게 가벼운 데이트를 제안해 보세요.", pattern: "Ti va di ___ insieme ___?", hint: "prendere un gelato / fare una passeggiata + stasera / domani", example: "Ti va di prendere un gelato insieme stasera?"},
  dialog: { title: "베로나에서 여행 친구에게 커피 제안하기", lines: [
    {who: "npc", es: "Che bella giornata oggi a Verona, vero?", ko: "오늘 베로나 날씨 정말 좋다, 그렇지?"},
    {who: "me", opts: [
      {es: "Sì, bellissima! Posso offrirti un caffè?", ko: "응, 정말 좋다! 커피 한 잔 사도 될까?", ok: true},
      {es: "Ti amo!", ko: "사랑해!", ok: false, why: "처음 이야기하는 사람에게 너무 무거운 고백이에요."},
      {es: "Dov'è la farmacia?", ko: "약국이 어디야?", ok: false, why: "날씨 이야기에 엉뚱한 질문이에요."}
    ]},
    {who: "npc", es: "Con piacere! Conosco un bar carino in Piazza delle Erbe.", ko: "좋아! 에르베 광장에 괜찮은 바를 알아."},
    {who: "me", opts: [
      {es: "Non mi piace il caffè.", ko: "나 커피 안 좋아해.", ok: false, why: "방금 커피를 제안한 건 나예요."},
      {es: "Perfetto, andiamo! Sei molto simpatica.", ko: "좋아, 가자! 너 정말 성격 좋다.", ok: true}
    ]},
    {who: "npc", es: "Grazie, anche tu! Ti va di fare una passeggiata dopo?", ko: "고마워, 너도! 이따 산책할래?"},
    {who: "me", opts: [
      {es: "No. Perché?", ko: "싫어. 왜?", ok: false, why: "너무 퉁명스러워요. 거절하더라도 부드럽게 말해요."},
      {es: "Sono fidanzato con la pizza.", ko: "나는 피자랑 사귀어.", ok: false, why: "농담이 대화 흐름과 맞지 않아요."},
      {es: "Volentieri! Possiamo guardare il tramonto sull'Adige.", ko: "좋아! 아디제강 노을을 보면 되겠다.", ok: true}
    ]},
    {who: "npc", es: "Che bella idea. Ci sentiamo su WhatsApp per organizzarci?", ko: "좋은 생각이야. 약속 정하게 왓츠앱으로 연락할까?"},
    {who: "me", opts: [
      {es: "Certo! Mi dai il tuo numero?", ko: "물론! 번호 알려 줄래?", ok: true},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "연락처를 주고받는 순간이에요."}
    ]},
    {who: "npc", es: "Ecco qua. A dopo!", ko: "여기 있어. 이따 봐!"}
  ]}
});

/* ───────── 24. 종교와 문화 ───────── */
window.VAMOS.chapters.push({
  id: "beliefs", part: "social", no: 24, emoji: "⛪",
  ko: "종교와 문화", es: "Religione e cultura", en: "Beliefs & Culture",
  scene: "부활절(Pasqua) 주간에 로마에 도착했어요. 거리에서 만난 현지인과 종교·전통·축제 이야기를 서로 존중하며 나눠 보세요.",
  goals: ["자신의 종교나 신념을 간단히 말할 수 있다", "축제·전통의 의미를 묻고 한국 문화를 소개할 수 있다", "성당 방문 예절을 이해하고 지킬 수 있다"],
  phrases: [
    {es: "Sei religioso?", ko: "종교가 있어? (남성에게)", pr: "세이 렐리조조", mk: "qa", ans: {es: "Sono cattolico, ma non praticante.", ko: "가톨릭 신자지만 성당엔 잘 안 나가."}},
    {es: "Sono buddista.", ko: "저는 불교 신자예요.", pr: "소노 부디스따"},
    {es: "Non sono religiosa, ma rispetto le tradizioni.", ko: "종교는 없지만 전통은 존중해요. (여성)", pr: "논 소노 렐리조자, 마 리스뻬또 레 뜨라디치오니"},
    {es: "Che cosa si festeggia oggi?", ko: "오늘은 무슨 날이에요?", pr: "께 꼬자 시 페스떼자 오지", mk: "qa", ans: {es: "Oggi è il Venerdì Santo.", ko: "오늘은 성금요일이에요."}},
    {es: "Posso entrare in chiesa?", ko: "성당에 들어가도 되나요?", pr: "뽀쏘 엔뜨라레 인 끼에자"},
    {es: "A che ora è la messa?", ko: "미사는 몇 시예요?", pr: "아 께 오라 에 라 메싸"},
    {es: "Buona Pasqua!", ko: "부활절 잘 보내세요!", pr: "부오나 빠스꽈", mk: "short"},
    {es: "Chi è il santo patrono della città?", ko: "이 도시의 수호성인은 누구예요?", pr: "끼 에 일 산또 빠뜨로노 델라 치따"},
    {es: "In Corea festeggiamo il Chuseok.", ko: "한국에서는 추석을 쇠어요.", pr: "인 꼬레아 페스떼자모 일 추석"},
    {es: "È una tradizione molto antica.", ko: "아주 오래된 전통이에요.", pr: "에 우나 뜨라디치오네 몰또 안띠까"},
    {es: "Silenzio – Luogo di culto", ko: "정숙 – 예배 장소 (표지판)", pr: "실렌치오 – 루오고 디 꿀또", mk: "look"},
    {es: "Si prega di coprire le spalle.", ko: "어깨를 가려 주시기 바랍니다.", pr: "시 쁘레가 디 꼬쁘리레 레 스빨레", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아의 도시마다 수호성인(santo patrono)이 있고, 그 축일은 지역 휴일이 되기도 해요. 로마는 6월 29일 성 베드로·바오로, 밀라노는 12월 7일 성 암브로시오, 나폴리는 9월 19일 성 젠나로 축일이 유명해요."},
    {mk: "culture", ko: "성탄절이 다가오면 집과 성당마다 아기 예수 탄생 장면을 꾸민 presepe(구유 장식)를 만들어요. 나폴리의 산 그레고리오 아르메노 거리는 일 년 내내 presepe 인형을 파는 골목으로 유명해요."},
    {mk: "lang", ko: "명절 인사는 Buon Natale(메리 크리스마스), Buona Pasqua(부활절 잘 보내), 무엇이든 축하할 때는 Auguri!(축하해요, 좋은 날 되세요)를 쓰면 돼요."}
  ],
  vocab: [
    {es: "la religione", ko: "종교"}, {es: "la chiesa", ko: "교회, 성당"}, {es: "la messa", ko: "미사"},
    {es: "il santo / la santa", ko: "성인"}, {es: "il Papa", ko: "교황"}, {es: "la festa", ko: "축제, 파티, 휴일"},
    {es: "la tradizione", ko: "전통"}, {es: "la processione", ko: "(종교) 행렬"}, {es: "cattolico / cattolica", ko: "가톨릭의"},
    {es: "il tempio", ko: "사원, 신전"}, {es: "il Natale", ko: "성탄절"}, {es: "la Pasqua", ko: "부활절"}
  ],
  quiz: [
    {q: "'Buona Pasqua!'는 언제 하는 인사일까요?", opts: ["성탄절", "부활절", "새해", "생일"], a: 1, ex: "la Pasqua = 부활절."},
    {q: "도시마다 정해진 '수호성인'을 이탈리아어로?", opts: ["il santo patrono", "il Papa", "il prete", "il sindaco"], a: 0, ex: "patrono = 보호자, 수호자. 수호성인 축일은 지역 휴일이 되기도 해요."},
    {q: "성당 입구의 'Si prega di coprire le spalle.'는?", opts: ["사진 촬영 금지", "모자를 벗어 주세요", "조용히 해 주세요", "어깨를 가려 주세요"], a: 3, ex: "coprire = 덮다, le spalle = 어깨."},
    {q: "종교가 없지만 존중을 표현하려면?", opts: ["Non mi piace la religione.", "Le chiese sono noiose.", "Non sono religioso, ma rispetto le tradizioni.", "Sono il Papa."], a: 2, ex: "rispettare = 존중하다."},
    {q: "무엇이든 축하할 때 두루 쓰는 한 마디는?", opts: ["Pazienza!", "Auguri!", "Peccato!", "Basta!"], a: 1, ex: "Auguri! = 축하해요, 좋은 일 가득하길."}
  ],
  poll: {q: "여행 중 가장 보고 싶은 이탈리아 전통은?", opts: ["🎭 베네치아 카니발", "🐎 시에나 팔리오 경마", "⛪ 부활절 미사", "🎄 나폴리 성탄 구유 장식", "🍊 이브레아 오렌지 전투"]},
  write: {prompt: "한국의 명절이나 전통을 이탈리아어로 소개해 보세요.", pattern: "In Corea festeggiamo ___ a/in ___.", hint: "il Chuseok / il Capodanno lunare + settembre / gennaio·febbraio", example: "In Corea festeggiamo il Capodanno lunare a gennaio o a febbraio."},
  dialog: { title: "부활절 주간 로마의 성당 앞에서", lines: [
    {who: "npc", es: "Buongiorno! È la prima volta che viene a Roma per Pasqua?", ko: "안녕하세요! 부활절에 로마는 처음 오셨어요?"},
    {who: "me", opts: [
      {es: "Sì, è la prima volta. Che cosa si festeggia oggi?", ko: "네, 처음이에요. 오늘은 무슨 날이에요?", ok: true},
      {es: "No, sono di Roma.", ko: "아니요, 저 로마 사람이에요.", ok: false, why: "여행자인 내 상황과 맞지 않는 대답이에요."}
    ]},
    {who: "npc", es: "Oggi è il Venerdì Santo. Stasera c'è la Via Crucis al Colosseo con il Papa.", ko: "오늘은 성금요일이에요. 오늘 밤 콜로세움에서 교황님과 함께하는 십자가의 길 행렬이 있어요."},
    {who: "me", opts: [
      {es: "Che noia!", ko: "지루하겠다!", ok: false, why: "상대의 전통을 무시하는 무례한 반응이에요."},
      {es: "Il Papa è il mio amico.", ko: "교황님은 제 친구예요.", ok: false, why: "사실과 맞지 않는 엉뚱한 말이에요."},
      {es: "Che interessante! Si può partecipare anche se non si è cattolici?", ko: "흥미롭네요! 가톨릭 신자가 아니어도 참여할 수 있나요?", ok: true}
    ]},
    {who: "npc", es: "Certo, tutti sono benvenuti. Lei è religiosa?", ko: "물론이죠, 누구나 환영해요. 종교가 있으세요?"},
    {who: "me", opts: [
      {es: "Non sono religiosa, ma rispetto molto le tradizioni.", ko: "종교는 없지만 전통을 매우 존중해요.", ok: true},
      {es: "Sì, sono una chiesa.", ko: "네, 저는 성당이에요.", ok: false, why: "말이 되지 않아요. Sono cattolica 처럼 말해야 해요."}
    ]},
    {who: "npc", es: "Brava. E in Corea ci sono feste simili?", ko: "좋네요. 한국에도 비슷한 명절이 있나요?"},
    {who: "me", opts: [
      {es: "Buon Natale!", ko: "메리 크리스마스!", ok: false, why: "지금은 부활절이고, 질문에 대한 답도 아니에요."},
      {es: "Sì, per esempio il Chuseok: ringraziamo gli antenati per il raccolto.", ko: "네, 예를 들면 추석이요. 조상께 수확을 감사드려요.", ok: true}
    ]},
    {who: "npc", es: "Che bella tradizione! Buona Pasqua, allora!", ko: "멋진 전통이네요! 그럼 부활절 잘 보내세요!"}
  ]}
});

/* ───────── 25. 스포츠 ───────── */
window.VAMOS.chapters.push({
  id: "sports", part: "social", no: 25, emoji: "⚽",
  ko: "스포츠", es: "Sport", en: "Sports",
  scene: "밀라노 산시로 경기장에서 세리에 A 축구 경기를 직관하기로 했어요. 좋아하는 스포츠를 이야기하고, 티켓을 사고, 관중석에서 응원하며 경기 결과를 물어보세요.",
  goals: ["좋아하는 스포츠와 응원하는 팀을 말할 수 있다", "경기 티켓을 사고 좌석을 찾을 수 있다", "경기 상황과 결과를 묻고 답할 수 있다"],
  phrases: [
    {es: "Ti piace il calcio?", ko: "축구 좋아해?", pr: "띠 삐아체 일 깔쵸", mk: "qa", ans: {es: "Sì, tantissimo! Lo guardo ogni domenica.", ko: "응, 엄청! 일요일마다 봐."}},
    {es: "Per che squadra tifi?", ko: "어느 팀 응원해?", pr: "뻬르 께 스꽈드라 띠피", mk: "qa", ans: {es: "Tifo per il Milan, e tu?", ko: "난 AC 밀란 응원해, 너는?"}},
    {es: "Vorrei due biglietti per la partita di domenica.", ko: "일요일 경기 표 두 장 주세요.", pr: "보레이 두에 빌리에띠 뻬르 라 빠르띠따 디 도메니까"},
    {es: "Dove sono i nostri posti?", ko: "우리 자리가 어디예요?", pr: "도베 소노 이 노스뜨리 뽀스띠"},
    {es: "Chi sta vincendo?", ko: "누가 이기고 있어요?", pr: "끼 스따 빈첸도"},
    {es: "Qual è il risultato?", ko: "점수가 어떻게 돼요?", pr: "꽐레 일 리줄따또"},
    {es: "Forza Azzurri!", ko: "힘내라, 이탈리아 대표팀!", pr: "포르차 아주리", mk: "short"},
    {es: "Che partita!", ko: "대단한 경기다!", pr: "께 빠르띠따", mk: "short"},
    {es: "Si può fare il tour dello stadio?", ko: "경기장 투어를 할 수 있나요?", pr: "시 뿌오 파레 일 뚜르 델로 스따디오"},
    {es: "Faccio jogging ogni mattina.", ko: "매일 아침 조깅을 해요.", pr: "파쵸 조깅 온니 마띠나"},
    {es: "Settore ospiti", ko: "원정 팬 구역 (표지판)", pr: "세또레 오스삐띠", mk: "look"},
    {es: "È finita due a uno.", ko: "2 대 1로 끝났어요.", pr: "에 피니따 두에 아 우노", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "이탈리아 세리에 A 경기 티켓은 보통 구매자 이름이 찍히는 실명제라, 입장할 때 여권 등 신분증을 확인해요. 티켓은 구단 공식 사이트나 공식 판매처에서 사는 것이 안전합니다."},
    {mk: "culture", ko: "밀라노의 산시로(Stadio Giuseppe Meazza)는 AC 밀란과 인테르가 함께 쓰는 경기장이라, 두 팀이 맞붙는 '밀라노 더비'는 도시 전체가 들썩여요. 이탈리아 대표팀은 파란 유니폼 때문에 gli Azzurri라고 불려요."},
    {mk: "lang", ko: "'~를 응원하다'는 tifare per ~, 열성 팬은 il tifoso / la tifosa예요. 응원 구호는 'Forza + 팀 이름!' 공식이면 어디서나 통해요."}
  ],
  vocab: [
    {es: "il calcio", ko: "축구"}, {es: "la partita", ko: "경기"}, {es: "la squadra", ko: "팀"},
    {es: "lo stadio", ko: "경기장"}, {es: "il gol", ko: "골"}, {es: "il tifoso / la tifosa", ko: "팬 (남/여)"},
    {es: "l'arbitro (m)", ko: "심판"}, {es: "il pareggio", ko: "무승부"}, {es: "il giocatore", ko: "선수"},
    {es: "il ciclismo", ko: "사이클"}, {es: "il nuoto", ko: "수영"}, {es: "la palestra", ko: "헬스장, 체육관"}
  ],
  quiz: [
    {q: "'어느 팀 응원해?'를 이탈리아어로?", opts: ["Per che squadra tifi?", "Dove giochi?", "Chi è l'arbitro?", "Quanto costa la squadra?"], a: 0, ex: "tifare per ~ = ~를 응원하다."},
    {q: "이탈리아 축구 대표팀의 별명은?", opts: ["i Rossi", "i Leoni", "gli Azzurri", "i Bianchi"], a: 2, ex: "파란색(azzurro) 유니폼에서 나온 별명이에요."},
    {q: "'il pareggio'는?", opts: ["승리", "패배", "연장전", "무승부"], a: 3, ex: "pareggiare = 비기다."},
    {q: "세리에 A 경기장에 갈 때 꼭 챙겨야 하는 것은?", opts: ["신분증(여권)", "우산", "현금 100유로", "응원 깃발"], a: 0, ex: "실명제 티켓이라 입장 시 신분증을 확인해요."},
    {q: "'È finita due a uno.'의 뜻은?", opts: ["2시 1분에 끝났어요.", "2 대 1로 끝났어요.", "두 명이 퇴장했어요.", "2주 후에 끝나요."], a: 1, ex: "점수는 '숫자 a 숫자'로 말해요."}
  ],
  poll: {q: "여행 중 직접 보고 싶은 스포츠는?", opts: ["⚽ 세리에 A 축구", "🏎️ 몬차 F1 그랑프리", "🚴 지로 디탈리아 사이클", "🎾 로마 테니스 대회", "⛷️ 돌로미티 스키"]},
  write: {prompt: "내가 좋아하는 스포츠와 팀을 소개해 보세요.", pattern: "Mi piace ___ e tifo per ___.", hint: "il calcio / il basket / il tennis + 팀 이름", example: "Mi piace il calcio e tifo per l'Inter."},
  dialog: { title: "산시로 매표소와 관중석에서", lines: [
    {who: "npc", es: "Buonasera. Mi dica.", ko: "안녕하세요. 말씀하세요."},
    {who: "me", opts: [
      {es: "Vorrei due biglietti per la partita di stasera, per favore.", ko: "오늘 밤 경기 표 두 장 주세요.", ok: true},
      {es: "Vorrei due pizze, per favore.", ko: "피자 두 판 주세요.", ok: false, why: "여기는 경기장 매표소예요."},
      {es: "Sono un arbitro.", ko: "저는 심판이에요.", ok: false, why: "표를 사러 왔다는 말을 해야 해요."}
    ]},
    {who: "npc", es: "Certo. Mi serve un documento: i biglietti sono nominativi.", ko: "네. 신분증이 필요해요. 실명제 티켓이거든요."},
    {who: "me", opts: [
      {es: "Ecco i nostri passaporti.", ko: "여기 저희 여권이요.", ok: true},
      {es: "Non ho tempo.", ko: "시간이 없어요.", ok: false, why: "신분증이 없으면 표를 살 수 없어요."}
    ]},
    {who: "npc", es: "Grazie. Primo anello, settore rosso. Buona partita!", ko: "감사합니다. 1층 링, 빨간 구역이에요. 즐거운 관람 되세요!"},
    {who: "npc", es: "Ehi, per che squadra tifate voi?", ko: "저기, 너희는 어느 팀 응원해?"},
    {who: "me", opts: [
      {es: "Dov'è il bagno?", ko: "화장실 어디예요?", ok: false, why: "응원하는 팀을 물었어요."},
      {es: "Tifiamo per il Milan! Chi sta vincendo?", ko: "우린 AC 밀란 응원해! 누가 이기고 있어?", ok: true}
    ]},
    {who: "npc", es: "Per ora siamo uno a uno. Ma guarda... GOL!", ko: "지금은 1 대 1이야. 그런데 저기 봐… 골!"},
    {who: "me", opts: [
      {es: "Che noia!", ko: "지루해!", ok: false, why: "골이 들어간 순간에 어울리지 않아요."},
      {es: "Ho perso il biglietto.", ko: "표를 잃어버렸어요.", ok: false, why: "지금은 응원할 순간이에요."},
      {es: "Che partita! Forza Milan!", ko: "대단한 경기다! 힘내라 밀란!", ok: true}
    ]},
    {who: "npc", es: "Due a uno per noi! Che serata!", ko: "우리가 2 대 1로 앞서! 정말 멋진 밤이야!"}
  ]}
});

/* ───────── 26. 아웃도어·날씨 ───────── */
window.VAMOS.chapters.push({
  id: "outdoors", part: "social", no: 26, emoji: "🏞️", widget: "weather",
  ko: "아웃도어·날씨", es: "All'aria aperta", en: "Outdoors",
  scene: "돌로미티 산맥 트레킹을 앞두고 산장(rifugio)에 도착했어요. 산장 직원에게 코스와 내일 날씨를 묻고, 호수·해변 등 자연에서 필요한 표현까지 익혀 보세요.",
  goals: ["날씨를 묻고 오늘·내일 날씨를 말할 수 있다", "트레킹 코스의 소요 시간·난이도를 물어볼 수 있다", "자연 속에서 안전 관련 정보를 확인할 수 있다"],
  phrases: [
    {es: "Che tempo fa domani?", ko: "내일 날씨 어때요?", pr: "께 뗌뽀 파 도마니", mk: "qa", ans: {es: "Domani c'è il sole, ma nel pomeriggio può piovere.", ko: "내일은 맑지만 오후에 비가 올 수도 있어요."}},
    {es: "Quanto dura il sentiero?", ko: "이 코스는 얼마나 걸려요?", pr: "꽌또 두라 일 센띠에로", mk: "qa", ans: {es: "Circa tre ore, andata e ritorno.", ko: "왕복 약 세 시간이요."}},
    {es: "È difficile questo percorso?", ko: "이 코스는 어려운가요?", pr: "에 디피칠레 꿰스또 뻬르꼬르소"},
    {es: "Il sentiero è ben segnalato?", ko: "길 표시가 잘 되어 있나요?", pr: "일 센띠에로 에 벤 센냘라또"},
    {es: "Fa freddo in cima?", ko: "정상은 추운가요?", pr: "파 프레도 인 치마"},
    {es: "C'è pericolo di temporali?", ko: "뇌우가 칠 위험이 있나요?", pr: "체 뻬리꼴로 디 뗌뽀랄리"},
    {es: "Fa caldo!", ko: "덥다!", pr: "파 깔도", mk: "short"},
    {es: "Piove.", ko: "비가 와요.", pr: "삐오베", mk: "short"},
    {es: "Si può fare il bagno nel lago?", ko: "호수에서 수영해도 되나요?", pr: "시 뿌오 파레 일 반뇨 넬 라고"},
    {es: "Dov'è il rifugio più vicino?", ko: "가장 가까운 산장이 어디예요?", pr: "도베 일 리푸조 삐우 비치노"},
    {es: "Sentiero 101 – Rifugio Lavaredo 1h 30'", ko: "101번 등산로 – 라바레도 산장 1시간 30분 (이정표)", pr: "센띠에로 첸또우노 – 리푸조 라바레도", mk: "look"},
    {es: "Partite presto: in montagna il tempo cambia in fretta.", ko: "일찍 출발하세요. 산에서는 날씨가 금방 바뀌어요.", pr: "빠르띠떼 쁘레스또: 인 몬따냐 일 뗌뽀 깜비아 인 프레따", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "날씨는 주로 fare 동사로 말해요: Fa caldo(덥다), Fa freddo(춥다), Fa bel tempo(날씨 좋다). 비·눈은 동사 하나로 Piove(비 온다), Nevica(눈 온다), 해·바람은 C'è il sole, C'è vento처럼 말해요."},
    {mk: "culture", ko: "이탈리아 산길은 이탈리아 산악회(CAI)가 칠한 빨강-흰색-빨강 페인트 표시와 번호로 안내돼요. 여름 돌로미티는 오후에 갑자기 뇌우가 치는 일이 잦으니 아침 일찍 출발하고, 긴급 상황에는 112로 신고하세요."},
    {mk: "culture", ko: "이탈리아 해변은 파라솔·선베드를 유료로 빌려주는 해수욕장(stabilimento balneare, lido)과 누구나 무료로 쓰는 해변(spiaggia libera)으로 나뉘어요. 성수기 8월에는 유료 구역 예약이 일찍 마감돼요."}
  ],
  vocab: [
    {es: "il tempo", ko: "날씨 / 시간"}, {es: "il sole", ko: "해"}, {es: "la pioggia", ko: "비"},
    {es: "la neve", ko: "눈"}, {es: "il vento", ko: "바람"}, {es: "il temporale", ko: "뇌우"},
    {es: "la montagna", ko: "산"}, {es: "il sentiero", ko: "오솔길, 등산로"}, {es: "il rifugio", ko: "산장"},
    {es: "il lago", ko: "호수"}, {es: "la spiaggia", ko: "해변"}, {es: "la previsione del tempo", ko: "일기예보"}
  ],
  quiz: [
    {q: "'오늘 날씨 어때요?'를 이탈리아어로?", opts: ["Che ora è oggi?", "Che tempo fa oggi?", "Quanto tempo hai?", "Dov'è il tempo?"], a: 1, ex: "il tempo는 '날씨'와 '시간' 둘 다 뜻해요. Che tempo fa? = 날씨 어때?"},
    {q: "'Nevica.'의 뜻은?", opts: ["바람이 분다", "비가 온다", "안개가 꼈다", "눈이 온다"], a: 3, ex: "la neve(눈) → nevicare(눈이 오다)."},
    {q: "'덥다'를 이탈리아어로?", opts: ["Fa caldo.", "Ho freddo.", "È sole.", "Fa vento."], a: 0, ex: "날씨의 더위·추위는 fare 동사로 말해요: Fa caldo / Fa freddo."},
    {q: "이탈리아 등산로의 빨강-흰색-빨강 표시는 무엇을 뜻할까요?", opts: ["출입 금지", "위험 구간", "공식 등산로 표시", "사유지"], a: 2, ex: "이탈리아 산악회(CAI)가 칠한 공식 등산로 표시예요."},
    {q: "'il rifugio'는?", opts: ["쓰레기통", "산장", "피난민", "구조대"], a: 1, ex: "산 위에서 숙박·식사를 제공하는 대피소 겸 산장이에요."}
  ],
  poll: {q: "이탈리아 자연 여행, 어디로 가고 싶나요?", opts: ["🏔️ 돌로미티 트레킹", "🏖️ 사르데냐 해변", "🌋 에트나 화산", "🛶 코모 호수", "🍇 토스카나 포도밭"]},
  write: {prompt: "오늘의 날씨를 이탈리아어로 말해 보세요.", pattern: "Oggi ___ e ___.", hint: "fa caldo / fa freddo / c'è il sole / piove / c'è vento", example: "Oggi c'è il sole e fa caldo."},
  dialog: { title: "돌로미티 산장에서 트레킹 정보 묻기", lines: [
    {who: "npc", es: "Buonasera! Domani fate il giro delle Tre Cime?", ko: "안녕하세요! 내일 트레 치메 일주 코스 하세요?"},
    {who: "me", opts: [
      {es: "Sì. Quanto dura il sentiero?", ko: "네. 코스가 얼마나 걸려요?", ok: true},
      {es: "No, grazie, ho già mangiato.", ko: "아니요, 괜찮아요. 이미 먹었어요.", ok: false, why: "음식을 권한 게 아니라 내일 코스를 물었어요."}
    ]},
    {who: "npc", es: "Circa quattro ore. Non è difficile, ma ci sono alcune salite.", ko: "약 네 시간이요. 어렵진 않지만 오르막이 몇 군데 있어요."},
    {who: "me", opts: [
      {es: "Fa caldo in cucina.", ko: "부엌이 더워요.", ok: false, why: "코스 이야기와 상관없어요."},
      {es: "Il conto, per favore.", ko: "계산서 주세요.", ok: false, why: "아직 정보를 묻는 중이에요."},
      {es: "Va bene. E che tempo fa domani?", ko: "알겠어요. 그런데 내일 날씨는 어때요?", ok: true}
    ]},
    {who: "npc", es: "La mattina c'è il sole, ma nel pomeriggio ci possono essere temporali.", ko: "오전엔 맑지만 오후에는 뇌우가 칠 수 있어요."},
    {who: "me", opts: [
      {es: "Allora partiamo presto. A che ora è la colazione?", ko: "그럼 일찍 출발할게요. 아침 식사는 몇 시예요?", ok: true},
      {es: "Perfetto, partiamo alle tre del pomeriggio.", ko: "좋아요, 오후 3시에 출발할게요.", ok: false, why: "오후에 뇌우가 온다고 했으니 위험해요."}
    ]},
    {who: "npc", es: "Dalle sei e mezza. Portate anche una giacca: in cima fa freddo.", ko: "6시 반부터요. 재킷도 챙기세요. 정상은 추워요."},
    {who: "me", opts: [
      {es: "Grazie mille per i consigli! Buonanotte.", ko: "조언 정말 감사해요! 안녕히 주무세요.", ok: true},
      {es: "Fa caldo, non serve.", ko: "더우니까 필요 없어요.", ok: false, why: "정상은 춥다고 했어요. 산에서는 조언을 따르는 게 안전해요."}
    ]},
    {who: "npc", es: "Prego! Buonanotte e buona escursione!", ko: "천만에요! 안녕히 주무시고 즐거운 트레킹 되세요!"}
  ]}
});
