/* Language pack — Italian */
(function(){
const U=['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove'];
const T={2:'venti',3:'trenta',4:'quaranta',5:'cinquanta',6:'sessanta',7:'settanta',8:'ottanta',9:'novanta'};
/* comp=true → the number is the tail of a compound (tre → tré: ventitré, centotré, milletré) */
function num(n, comp){
  if(n<20) return (comp && n===3) ? 'tré' : U[n];
  if(n<100){ const t=Math.floor(n/10), u=n%10; let s=T[t]; if(u===1||u===8) s=s.slice(0,-1); return s+(u?(u===3?'tré':U[u]):''); }
  if(n<1000){ const h=Math.floor(n/100), r=n%100; const s=(h===1?'cento':U[h]+'cento'); if(!r) return s;
    const tail=num(r,true); return (tail[0]==='o' ? s.slice(0,-1) : s)+tail; }
  const k=Math.floor(n/1000), r=n%1000; return (k===1?'mille':U[k]+'mila')+(r?num(r,true):'');
}
const HOURS=['dodici','una','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici'];
function time(h,m){ let hh=h, mm=m, meno=false; if(m>30){ hh=h%12+1; mm=60-m; meno=true; }
  const art=(hh===1)?"È l'una":`Sono le ${HOURS[hh]}`; if(mm===0) return art+' in punto';
  return `${art} ${meno?'meno':'e'} ${mm===15?'un quarto':mm===30?'mezza':num(mm)}`; }
const priceWords=(e,c)=>`${num(e).replace(/uno$/,'un')} euro${c?` e ${num(c)}`:''}`;
const fmt=(e,c)=>`${e},${String(c).padStart(2,'0')} €`;
const ART={'Bruschetta al pomodoro':'una','Caprese':'la','Prosciutto e melone':'il','Carpaccio di manzo':'il','Spaghetti alla carbonara':'gli','Risotto ai funghi porcini':'il','Lasagne alla bolognese':'le','Gnocchi al pesto':'gli','Saltimbocca alla romana':'i','Pollo alla cacciatora':'il','Branzino al forno':'il','Melanzane alla parmigiana':'le','Tiramisù':'il','Panna cotta':'la','Cannolo siciliano':'un','Gelato artigianale':'un'};

window.LANG = {
  site:'travel_italian', code:'it', ko:'이탈리아어', en:'Italian', ttsBase:'it',
  voices:[{code:'it-IT',label:'🇮🇹 이탈리아 발음',hello:'Ciao, come stai?'}],
  ui:{ name:'Passaporto', accentName:'Andiamo!', heroFromTo:'공항에서 트라토리아까지',
    parts:['Prima di partire','Le basi','In viaggio','Vita sociale','Viaggiare sicuri','A tavola!'],
    icons:'Icone del libro', map:'Mappa del viaggio', vocab:'Vocabolario', wall:'La bacheca della classe', myPassport:'Il mio passaporto',
    panel:'Pannello della classe', dict:'Dizionario', roomCode:'Codice della classe', dictEx:'bagno', stamp:'TIMBRATO', passport:'PASSAPORTO', mrz:'ANDIAMO',
    like:'Bravo!', welcome:'Benvenuto/a', askName:'Scrivi il tuo nome:', cheers:['Perfetto!','Molto bene!','Forza!'], chars:'à è é ì ò ù',
    footer:'다인원격평생교육직업학원 HR 성인 외국어 프로그램', book:'이탈리아어 여행회화 33개 장면 — 연습 문장·설명은 다인에듀 수업용으로 새로 작성되었습니다.' },
  w:{
    world:{ title:'🗺️ 이탈리아 지역 지도 — 가고 싶은 지역 투표 & 주도(州都) 퀴즈', voteQ:'이번 과정에서 가장 가 보고 싶은 지역을 눌러 투표하세요', quizQ:'주도(州都) 퀴즈 — 이 지역의 주도(capoluogo)는?', quizLabel:'주도 퀴즈 순위', topLabel:'가고 싶은 지역 TOP',
      regions:{nord:'북부 이탈리아',centro:'중부 이탈리아',sud:'남부 이탈리아·섬',ext:'이탈리아어를 쓰는 이웃'},
      places:[['PIE','🏔️','Piemonte','피에몬테','Torino','nord'],['VDA','⛷️',"Valle d'Aosta",'발레다오스타','Aosta','nord'],['LIG','⛵','Liguria','리구리아','Genova','nord'],['LOM','🏙️','Lombardia','롬바르디아','Milano','nord'],['TAA','🍎','Trentino-Alto Adige','트렌티노알토아디제','Trento','nord'],['VEN','🚣','Veneto','베네토','Venezia','nord'],['FVG','🍇','Friuli-Venezia Giulia','프리울리베네치아줄리아','Trieste','nord'],['EMR','🧀','Emilia-Romagna','에밀리아로마냐','Bologna','nord'],
        ['TOS','🍷','Toscana','토스카나','Firenze','centro'],['UMB','🫒','Umbria','움브리아','Perugia','centro'],['MAR','🏖️','Marche','마르케','Ancona','centro'],['LAZ','🏛️','Lazio','라치오','Roma','centro'],['ABR','🐺','Abruzzo','아브루초',"L'Aquila",'centro'],
        ['CAM','🍕','Campania','캄파니아 (나폴리·아말피 해안)','Napoli','sud'],['MOL','🌾','Molise','몰리세','Campobasso','sud'],['PUG','🏠','Puglia','풀리아','Bari','sud'],['BAS','🪨','Basilicata','바실리카타 (마테라)','Potenza','sud'],['CAL','🌶️','Calabria','칼라브리아','Catanzaro','sud'],['SIC','🍋','Sicilia','시칠리아','Palermo','sud'],['SAR','🏝️','Sardegna','사르데냐','Cagliari','sud'],
        ['SM','🇸🇲','San Marino','산마리노',null,'ext'],['VA','🇻🇦','Città del Vaticano','바티칸 시국',null,'ext'],['CH','🇨🇭','Svizzera (Ticino)','스위스 티치노주','Bellinzona','ext']],
      stat:{title:'이탈리아어 사용 인구 (어림값)', pct:76, big:'약 8,500만', lines:['<b style="color:#c8553d">■</b> 모국어 화자 약 6,500만 명','<b style="color:#e3a03a">■</b> 제2언어 화자 포함 약 8,500만 명','<span class="muted">이탈리아·산마리노·스위스 공용어 · 바티칸의 실무 언어</span>']} },
    pron:{ chart:[['c (a·o·u)','casa','ㄲ'],['c (e·i)','ciao','ㅊ'],['ch','chiesa','ㄲ (h는 소리 없음)'],['g (a·o·u)','gatto','ㄱ'],['g (e·i)','gelato','ㅈ'],['gh','spaghetti','ㄱ'],['gn','gnocchi','ㄴ+이 (뇨·냐)'],['gli','famiglia','ㄹ리 (혀를 넓게)'],['sc (e·i)','pesce','쉬 (sh)'],['sch','schiena','스ㄲ'],['h','hotel','묵음'],['zz','pizza','ㅊ (츠)'],['z','zucchero','ㅈ (즈)'],['r','Roma','ㄹ (혀끝 떨기)'],['doppie','notte','겹자음: 한 박자 멈췄다 발음'],['qu','quattro','꽈']],
      pairs:[['pala','palla'],['caro','carro'],['sete','sette'],['nono','nonno'],['fato','fatto'],['casa','cassa'],['pena','penna'],['cane','canne'],['sera','serra']],
      note:'이탈리아어는 겹자음(tt, ll, nn…)을 길게 끌어 발음해요. sete(갈증)와 sette(7)는 전혀 다른 단어!' },
    grammar:{ title:'🧩 동사 변화표 — 빈칸 채우기',
      table:{head:['','essere','avere','andare','volere','potere','prendere'], rows:[['io','sono','ho','vado','voglio','posso','prendo'],['tu','sei','hai','vai','vuoi','puoi','prendi'],['lui / lei / Lei','è','ha','va','vuole','può','prende'],['noi','siamo','abbiamo','andiamo','vogliamo','possiamo','prendiamo'],['voi','siete','avete','andate','volete','potete','prendete'],['loro','sono','hanno','vanno','vogliono','possono','prendono']]},
      note:'<b>Lei</b>(존칭 "당신")는 3인칭 단수 형태를 씁니다. 원하는 것을 정중하게 말할 때는 <b>vorrei</b>(~을 원하는데요)를 쓰세요.',
      qs:[{s:'Io ___ di Seul.',a:'sono',w:['sei','è','siamo'],ko:'저는 서울 출신이에요.',tag:'essere'},{s:'Scusi, dove ___ la stazione?',a:'è',w:['sono','sei','siete'],ko:'실례지만, 역이 어디에 있어요?',tag:'essere'},{s:'Scusi, ___ una camera libera?',a:'ha',w:['ho','hai','abbiamo'],ko:'실례지만, 빈 방 있으세요?',tag:'avere'},{s:'Domani noi ___ a Firenze.',a:'andiamo',w:['vado','va','vanno'],ko:'내일 우리는 피렌체에 가요.',tag:'andare'},{s:'Io ___ un caffè, grazie.',a:'prendo',w:['prendi','prende','prendiamo'],ko:'저는 커피 한 잔 할게요.',tag:'prendere'},{s:'(tu) ___ parlare più piano?',a:'Puoi',w:['Posso','Può','Possono'],ko:'좀 더 천천히 말해 줄 수 있어?',tag:'potere'},{s:'Noi ___ stanchi.',a:'siamo',w:['sono','è','siete'],ko:'우리는 피곤해요.',tag:'essere'},{s:'Quanti anni ___ (tu)?',a:'hai',w:['ho','ha','hanno'],ko:'너 몇 살이야?',tag:'avere'},{s:'Loro ___ una prenotazione.',a:'hanno',w:['ho','ha','avete'],ko:'그들은 예약이 있어요.',tag:'avere'},{s:'Dove ___ Lei stasera?',a:'va',w:['vado','vai','andiamo'],ko:'오늘 저녁 어디 가세요?',tag:'andare'},{s:'Voi ___ un tavolo per quattro?',a:'volete',w:['voglio','vuole','vogliono'],ko:'너희 4인용 테이블 원해?',tag:'volere'},{s:'(io) ___ pagare con la carta?',a:'Posso',w:['Puoi','Può','Possiamo'],ko:'카드로 계산해도 될까요?',tag:'potere'},{s:'Mia sorella ___ vedere il Colosseo.',a:'vuole',w:['voglio','vuoi','vogliamo'],ko:'제 여동생은 콜로세움을 보고 싶어 해요.',tag:'volere'}] },
    numbers:{ num:n=>num(n), note:'21·28처럼 uno·otto 앞에서는 끝모음이 빠지고(ventuno, ventotto), 끝자리 3은 tré로 써요(ventitré). 1000은 mille, 2000부터는 duemila.' },
    clock:{ time, h24:false, q:'Che ore sono?', note:"1시만 È l'una, 나머지는 Sono le + 숫자. 15분 e un quarto, 30분 e mezza, …분 전 meno.", days:[['월','lunedì'],['화','martedì'],['수','mercoledì'],['목','giovedì'],['금','venerdì'],['토','sabato'],['일','domenica']] },
    timetable:{ title:'🚉 출발 안내판 읽기 — Partenze', board:'PARTENZE · Roma Termini', head:['ORARIO','DESTINAZIONE','BINARIO','STATO'], st:{ok:'In orario',late:'In ritardo',cancel:'Cancellato'},
      cities:['Firenze','Milano','Napoli','Venezia','Bologna','Torino','Pisa','Verona','Orvieto','Salerno'],
      qTime:c=>({q:`A che ora parte il treno per ${c}?`,ko:`${c}행 기차는 몇 시에 출발해요?`}), qPlat:c=>({q:`Da quale binario parte il treno per ${c}?`,ko:`${c}행 기차는 몇 번 승강장에서 출발해요?`}), qStat:c=>({q:`Il treno per ${c} è in orario?`,ko:`${c}행 기차는 정시에 출발하나요?`}),
      sayTime:(c,hm)=>`Il treno per ${c} parte alle ${hm}.`, sayPlat:n=>`Parte dal binario ${num(n)}.`, plat:n=>`Binario ${n}`,
      look:'<b class="notranslate">Partenze</b> 출발 · <b class="notranslate">Arrivi</b> 도착 · <b class="notranslate">Binario</b> 승강장 · <b class="notranslate">In ritardo</b> 지연' },
    map:{ here:'Sei qui', instrTitle:'Indicazioni', straight:n=>`Vai sempre dritto per ${n===1?'un isolato':['','un','due','tre','quattro'][n]+' isolati'}.`, turn:left=>`Gira a ${left?'sinistra':'destra'}.`, more:n=>`Prosegui per ${n===1?'un altro isolato':'altri '+['','uno','due','tre','quattro'][n]+' isolati'}.`, arrived:'Ecco, sei a destinazione!',
      places:['il museo','la banca','la farmacia',"l'hotel",'la chiesa','il mercato','la stazione','il ristorante',"l'ufficio postale",'il parco','il bar',"l'ospedale"],
      hints:[['sempre dritto','직진'],['a sinistra','왼쪽'],['a destra','오른쪽'],["l'isolato",'블록']] },
    price:{ titleQ:'Quanto costa?', items:[['👕','la maglietta'],['👟','le scarpe da ginnastica'],['🧣','la sciarpa'],['🕶️','gli occhiali da sole'],['👜','la borsa di pelle'],['🧲','la calamita'],['📚','il libro'],['☕','la moka'],['🍷','il vino'],['🫒',"l'olio d'oliva"]],
      round(it){ const pl=/^(le|gli|i) /.test(it[1]); const e=1+Math.floor(Math.random()*95), c=[0,0,50,20,90,80][Math.floor(Math.random()*6)];
        const o=mkOpts(fmt(e,c),()=>fmt(Math.max(1,e+[10,-10,1,-1,20][Math.floor(Math.random()*5)]),[0,50,20,c][Math.floor(Math.random()*4)]));
        return {q:(pl?'Quanto costano ':'Quanto costa ')+it[1]+'?', line:`${it[1][0].toUpperCase()+it[1].slice(1)} ${pl?'costano':'costa'} ${priceWords(e,c)}.`, opts:o.opts, a:o.a}; } },
    feelings:{ q:'Come stai oggi?', note:'(남성 -o / 여성 -a)', feels:['Sono contento/a','Sono emozionato/a','Sono stanco/a','Sono nervoso/a','Sono tranquillo/a','Sono confuso/a','Ho fame',"Sono innamorato/a dell'Italia"], say:f=>f.replace(/\/a/g,''),
      opinQ:'Che ne pensi?', opins:[['Il cappuccino si beve solo la mattina.','카푸치노는 아침에만 마시는 것이다.'],['Un pranzo di due ore è una buona idea.','두 시간짜리 점심은 좋은 생각이다.'],['È meglio viaggiare da soli.','혼자 여행하는 게 더 좋다.']], agree:["Sono d'accordo.",'Dipende.',"Non sono d'accordo."] },
    weather:{ q:'Che tempo fa?', items:["C'è il sole.",'Fa caldo.','Fa freddo.','Piove.','Nevica.',"C'è vento.",'È nuvoloso.',"C'è un temporale.","C'è nebbia."], cities:['Roma','Milano','Venezia','Firenze','Napoli','Palermo','Torino'] },
    signs:{ items:['Uscita di emergenza','Pericolo','Vietato l\'accesso','Pronto soccorso','Polizia','Servizi igienici','Vietato fumare','Spingere','Tirare','Farmacia di turno','Chiuso','Aperto','Oggetti smarriti','Informazioni'] },
    body:{ q:'Dove le fa male?', patient:'Paziente', pattern:'Mi fa male + 신체 부위', parts:[['la testa','Mi fa male la testa.'],['la gola','Mi fa male la gola.'],['il petto','Mi fa male il petto.'],['lo stomaco','Mi fa male lo stomaco.'],['il braccio','Mi fa male il braccio.'],['la mano','Mi fa male la mano.'],['la gamba','Mi fa male la gamba.'],['il ginocchio','Mi fa male il ginocchio.'],['il piede','Mi fa male il piede.'],['la caviglia','Mi fa male la caviglia.']] },
    menu:{ wtitle:'오늘의 메뉴(Menù del giorno) 주문하기', title:'MENÙ DEL GIORNO', sub:'Pane e coperto inclusi', price:18, priceLabel:'18,00 €', cur:n=>n.toFixed(0)+' €',
      courses:[{key:'Antipasti',ko:'전채 요리'},{key:'Primi',ko:'첫 번째 요리 (파스타·리소토)'},{key:'Secondi',ko:'메인 요리 (고기·생선)'},{key:'Dolci',ko:'디저트'}],
      items:{Antipasti:[['Bruschetta al pomodoro','토마토 브루스케타'],['Caprese','토마토·모차렐라 샐러드'],['Prosciutto e melone','생햄과 멜론'],['Carpaccio di manzo','소고기 카르파초']],Primi:[['Spaghetti alla carbonara','카르보나라 스파게티'],['Risotto ai funghi porcini','포르치니 버섯 리소토'],['Lasagne alla bolognese','볼로냐식 라자냐'],['Gnocchi al pesto','바질 페스토 뇨키']],Secondi:[['Saltimbocca alla romana','로마식 송아지 살팀보카'],['Pollo alla cacciatora','토마토 닭고기 조림'],['Branzino al forno','농어 오븐구이'],['Melanzane alla parmigiana','가지 파르미자나']],Dolci:[['Tiramisù','티라미수'],['Panna cotta','판나코타'],['Cannolo siciliano','시칠리아 칸놀로'],['Gelato artigianale','수제 젤라토']]},
      order:(ci,name)=>`${['Come antipasto','Come primo','Come secondo','Come dolce'][ci]}, prendo ${ART[name]?ART[name]+' ':''}${name.toLowerCase()}.`, thanks:'Grazie.',
      waiter:[['Cosa prendete?','뭘 드시겠어요?'],['Il conto, per favore.','계산서 주세요.']] }
  }
};
})();
