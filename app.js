/* ========== DADOS ========== */
// en: [base, +s, -ing, passado, acabado]  irr: irregular?
// pt: [infinitivo, gerúndio, particípio]
// pres/past: [eu, você, ele, nós, eles]
let VERBS = [];   // carregado de verbs.json

const GROUPS=[
 {id:"all", t:"Todos",            s:"170 verbos"},
 {id:"base",t:"Núcleo",           s:"os que sustentam tudo"},
 {id:"dia", t:"Dia a dia",        s:"rotina, casa, trabalho"},
 {id:"fala",t:"Fala e pensamento",s:"dizer, ouvir, entender"},
 {id:"mov", t:"Corpo e movimento",s:"ir, pegar, quebrar"},
 {id:"ti",  t:"Tecnologia",       s:"código, deploy, infra"},
 {id:"acad",t:"Acadêmico",        s:"artigo, tese, defesa"},
 {id:"flag",t:"Atenção",          s:"os que você marcou"},
 {id:"seen",t:"Já estudados",     s:"o que passou por aqui"}
];

const PEOPLE=[
 {en:"I",pt:"eu"},{en:"you",pt:"você"},{en:"he",pt:"ele"},{en:"we",pt:"nós"},{en:"they",pt:"eles"}
];
// helpers em inglês, por pessoa
const BE_PRES=["am","are","is","are","are"];
const BE_PAST=["was","were","was","were","were"];
const HAVE   =["have","have","has","have","have"];
const DO_PRES=["do","do","does","do","do"];
// helpers em português, por pessoa
const ESTAR_P=["estou","está","está","estamos","estão"];
const ESTAR_I=["estava","estava","estava","estávamos","estavam"];
const TER_P  =["tenho","tem","tem","temos","têm"];
const TER_I  =["tinha","tinha","tinha","tínhamos","tinham"];
const IR_P   =["vou","vai","vai","vamos","vão"];

const TENSES=[
 {id:"pres", t:"Rotina",      s:"o que faço sempre"},
 {id:"past", t:"Passado",     s:"acabou e pronto"},
 {id:"fut",  t:"Futuro",      s:"ainda vai ser"},
 {id:"prog", t:"Agora",       s:"está rolando"},
 {id:"pprog",t:"Estava",      s:"rolava no passado"},
 {id:"fprog",t:"Vai estar",   s:"rolará no futuro"},
 {id:"perf", t:"Já fiz",      s:"passado que ainda pesa"},
 {id:"pperf",t:"Já tinha",    s:"antes de outra coisa"},
 {id:"fperf",t:"Já terei",    s:"pronto até certo ponto"},
 {id:"perfprog",t:"Venho fazendo", s:"começou e não parou"}
];
const MODES=[{id:"aff",t:"Afirmativa"},{id:"neg",t:"Negativa"},{id:"que",t:"Pergunta"}];

/* ========== FONÉTICA (aproximação em sons do português) ==========
   MAIÚSCULA = sílaba forte | R = r americano (língua enrolada, não vibra)
   TH = língua entre os dentes | H = sopro | â = som fraco, quase engolido   */
const PHON={
// peças da frente
"I":"ÁI","you":"IU","he":"HI","we":"UI","they":"THÊI",
"am":"ÉM","is":"IZ","are":"ÁR","was":"UÂZ","were":"UÂR",
"has":"HÉZ","had":"HÉD","will":"UIL","not":"NÓT",
"does":"DÂZ","did":"DID","be":"BI","been":"BIN",
// contrações
"I'm":"ÁIM","you're":"IÚR","he's":"HIZ","we're":"UÍR","they're":"THÉR",
"I've":"ÁIV","you've":"IÚV","we've":"UÍV","they've":"THÊIV",
"I'd":"ÁID","you'd":"IÚD","he'd":"HID","we'd":"UÍD","they'd":"THÊID",
"I'll":"ÁIL","you'll":"IÚL","he'll":"HIL","we'll":"UÍL","they'll":"THÊIL",
"isn't":"Í-zânt","aren't":"ÁRNT","wasn't":"UÂ-zânt","weren't":"UÂRNT",
"hasn't":"HÉ-zânt","haven't":"HÉ-vânt","hadn't":"HÉ-dânt","won't":"UÔUNT",
"don't":"DÔUNT","doesn't":"DÂ-zânt","didn't":"DÍ-dânt",
// bases
"work":"UÔRK","have":"HÉV","do":"DU","say":"SÊI","go":"GÔU","get":"GUÉT",
"make":"MÊIK","know":"NÔU","think":"THINK","take":"TÊIK","see":"SI","come":"CÂM",
"want":"UÂNT","use":"IUZ","find":"FÁIND","give":"GUIV","tell":"TÉL","call":"CÓL",
"try":"TRÁI","ask":"ÉSK","need":"NID","feel":"FIL","leave":"LIV","put":"PUT",
"keep":"KIP","help":"HÉLP","talk":"TÓK","start":"STÁRT","show":"CHÔU","hear":"HÍÂR",
"play":"PLÊI","run":"RÂN","live":"LÍV","learn":"LÂRN","speak":"SPIK","write":"RÁIT",
"read":"RID","eat":"IT","buy":"BÁI","build":"BILD","become":"bi-CÂM","mean":"MIN",
"let":"LÉT","begin":"bi-GUIN","turn":"TÂRN","move":"MUV","like":"LÁIK","look":"LUK",
"set":"SÉT","change":"TCHÊINDJ","follow":"FÓ-lôu","stop":"STÓP","create":"kri-ÊIT",
"open":"Ô-pân","walk":"UÓK","win":"UIN","remember":"ri-MÊM-bâr","love":"LÂV",
"wait":"UÊIT","send":"SÉND","expect":"eks-PÉKT","stay":"STÊI","fall":"FÓL","cut":"CÂT",
"reach":"RITCH","pass":"PÉS","sell":"SÉL","decide":"di-SÁID","pull":"PUL",
"return":"ri-TÂRN","explain":"eks-PLÊIN","carry":"KÉ-ri","break":"BRÊIK",
"receive":"ri-SIV","agree":"â-GRI","hit":"HIT","catch":"KÉTCH","draw":"DRÓ",
"choose":"TCHUZ","listen":"LÍ-sân","pay":"PÊI","meet":"MIT","continue":"cân-TÍ-niu",
"lead":"LID","understand":"ân-dâr-STÉND","watch":"UÓTCH","spend":"SPÉND","grow":"GRÔU",
"sit":"SIT","stand":"STÉND","lose":"LUZ","add":"ÉD","drive":"DRÁIV","sleep":"SLIP",
"drink":"DRINK","teach":"TITCH","forget":"fâr-GUÉT","wear":"UÉR","bring":"BRING",
"push":"PUCH",
// tecnologia e acadêmico
"apply":"â-PLÁI","click":"KLIK","compile":"câm-PÁIL","configure":"cân-FÍ-guiâr","connect":"câ-NÉKT","copy":"KÓ-pi","debug":"di-BÂG","delete":"di-LÍT","deploy":"di-PLÓI","design":"di-ZÁIN","develop":"di-VÉ-lâp","download":"DÁUN-lôud","execute":"ÉK-si-kiut","fetch":"FÉTCH","fix":"FIKS","generate":"DJÉ-nâ-rêit","handle":"HÉN-dâl","import":"im-PÓRT","install":"ins-TÓL","load":"LÔUD","merge":"MÂRDJ","migrate":"MÁI-grêit","monitor":"MÓ-ni-târ","process":"PRÓ-sés","release":"ri-LÍS","render":"RÉN-dâr","restart":"ri-STÁRT","save":"SÊIV","solve":"SÓLV","store":"STÓR","test":"TÉST","throw":"THRÔU","threw":"THRU","thrown":"THRÔUN","update":"âp-DÊIT","upload":"ÂP-lôud","validate":"VÉ-li-dêit","analyze":"É-nâ-láiz","argue":"ÁR-guiu","assume":"â-SUM","cite":"SÁIT","compare":"câm-PÉR","conclude":"cân-KLUD","consider":"cân-SÍ-dâr","define":"di-FÁIN","demonstrate":"DÉ-mâns-trêit","describe":"dis-KRÁIB","discuss":"dis-KÂS","establish":"es-TÉ-blich","evaluate":"i-VÉ-liu-êit","examine":"ig-ZÉ-min","focus":"FÔU-kâs","identify":"ai-DÉN-ti-fai","include":"in-KLUD","increase":"in-KRÍS","indicate":"ÍN-di-kêit","interpret":"in-TÂR-prât","investigate":"in-VÉS-ti-guêit","measure":"MÉ-jâr","observe":"âb-ZÂRV","propose":"prâ-PÔUZ","prove":"PRUV","proven":"PRÚ-vân","reduce":"ri-DIÚS","represent":"ré-pri-ZÉNT","require":"ri-KUÁIÂR","review":"ri-VIÚ","select":"si-LÉKT","state":"STÊIT","suggest":"sâg-DJÉST","summarize":"SÂ-mâ-raiz","support":"sâ-PÓRT","verify":"VÉ-ri-fai",
// formas irregulares
"used":"IUZD","done":"DÂN","said":"SÉD","went":"UÉNT","gone":"GÓN","got":"GÓT",
"gotten":"GÓ-tân","made":"MÊID","knew":"NIU","known":"NÔUN","thought":"THÓT",
"took":"TUK","taken":"TÊI-kân","saw":"SÓ","seen":"SIN","came":"KÊIM","found":"FÁUND",
"gave":"GUÊIV","given":"GUÍ-vân","told":"TÔULD","felt":"FÉLT","left":"LÉFT",
"kept":"KÉPT","shown":"CHÔUN","heard":"HÂRD","ran":"RÉN","spoke":"SPÔUK",
"spoken":"SPÔU-kân","wrote":"RÔUT","written":"RÍ-tân","ate":"ÊIT","eaten":"Í-tân",
"bought":"BÓT","built":"BILT","became":"bi-KÊIM","meant":"MÉNT","began":"bi-GUÉN",
"begun":"bi-GÂN","won":"UÂN","sent":"SÉNT","fell":"FÉL","fallen":"FÓ-lân",
"sold":"SÔULD","broke":"BRÔUK","broken":"BRÔU-kân","caught":"KÓT","drew":"DRU",
"drawn":"DRÓN","chose":"TCHÔUZ","chosen":"TCHÔU-zân","paid":"PÊID","met":"MÉT",
"led":"LÉD","understood":"ân-dâr-STUD","spent":"SPÉNT","grew":"GRU","grown":"GRÔUN",
"sat":"SÉT","stood":"STUD","lost":"LÓST","drove":"DRÔUV","driven":"DRÍ-vân",
"slept":"SLÉPT","drank":"DRÉNK","drunk":"DRÂNK","taught":"TÓT","forgot":"fâr-GÓT",
"forgotten":"fâr-GÓ-tân","wore":"UÓR","worn":"UÓRN","brought":"BRÓT"
};

// as terminações -s e -ed NÃO são decoradas: seguem regra mecânica
function suffixS(base){
  if(/e$/.test(base)){
    const s=base.slice(0,-1);
    if(/(s|z|x|c|g)$/.test(s)) return "-iz";
    return /(p|t|k|f)$/.test(s) ? "s" : "z";
  }
  if(/(s|z|x|ch|sh)$/.test(base)) return "-iz";
  return /(p|t|k|f|th)$/.test(base) ? "s" : "z";
}
function suffixED(base){
  const s=/e$/.test(base) ? base.slice(0,-1) : base;
  if(/(t|d)$/.test(s)) return "-id";
  return /(p|k|f|s|x|ch|sh)$/.test(s) ? "t" : "d";
}
// fonética de uma forma do verbo (i = 0..4)
function phonForm(v,i){
  const w=v.en[i];
  if(PHON[w]) return PHON[w];
  const b=PHON[v.en[0]];
  if(!b) return "";
  if(i===1) return b+suffixS(v.en[0]);
  if(i===2) return b+"-ing";
  return b+suffixED(v.en[0]);
}
function phonWord(w){ return PHON[w] || ""; }

/* ========== PLAYER EM LOOP ========== */
const player={on:false,items:[],i:0,timer:null,both:true,scope:"all"};

function enVoice(){ return voices.find(x=>/^en[-_]US/i.test(x.lang)) || voices.find(x=>/^en/i.test(x.lang)); }
function ptVoice(){ return voices.find(x=>/^pt[-_]BR/i.test(x.lang)) || voices.find(x=>/^pt/i.test(x.lang)); }

function sayThen(text,lang,done){
  if(!HAS_TTS||!text){ done(); return; }
  const u=new SpeechSynthesisUtterance(text);
  u.lang=lang; u.rate=rate;
  const v = lang.indexOf("pt")===0 ? ptVoice() : enVoice();
  if(v) u.voice=v;
  u.onend=done; u.onerror=done;
  speechSynthesis.speak(u);
}
function currentItems(){
  const v=VERBS[vi];
  const all=TENSES.map((tn,i)=>{
    const b=build(v,pi,tn.id,mode);
    return {en:sentence(b,mode), pt:sentenceLabel(b), row:i};
  });
  if(typeof player.scope==="number") return [all[player.scope]];
  if(player.scope==="sel" && picked.size) return all.filter(x=>picked.has(x.row));
  return all;
}
function highlightRow(n){
  document.querySelectorAll("#tbl tr").forEach(tr=>tr.classList.remove("playing"));
  if(n>=0){ const tr=document.querySelector('#tbl tr[data-row="'+n+'"]'); if(tr) tr.classList.add("playing"); }
}
function playStep(){
  if(!player.on) return;
  const it=player.items[player.i];
  if(!it){ stopPlayer(); return; }
  highlightRow(it.row);
  sayThen(it.en,"en-US",()=>{
    if(!player.on) return;
    if(player.both){
      player.timer=setTimeout(()=>{
        if(!player.on) return;
        sayThen(it.pt,"pt-BR",nextItem);
      },350);
    } else nextItem();
  });
}
function nextItem(){
  if(!player.on) return;
  player.timer=setTimeout(()=>{
    if(!player.on) return;
    player.i=(player.i+1)%player.items.length;
    playStep();
  },900);
}
function keepAlive(){
  if(!player.on) return;
  if(HAS_TTS && speechSynthesis.paused) speechSynthesis.resume();
  setTimeout(keepAlive,5000);
}
function startPlayer(scope){
  stopPlayer(true);
  player.scope=scope; player.items=currentItems(); player.i=0; player.on=true;
  renderPlayer(); playStep(); keepAlive();
}
function stopPlayer(silent){
  player.on=false; clearTimeout(player.timer);
  if(HAS_TTS) speechSynthesis.cancel();
  highlightRow(-1);
  if(!silent) renderPlayer();
}
function renderPlayer(){
  const box=$("player"); box.innerHTML="";
  const n = picked.size || TENSES.length;

  const main=document.createElement("button");
  main.type="button";
  main.className = player.on ? "play stop" : "play";
  main.textContent = player.on ? "⏹ Parar" : "▶ Tocar "+n+" em loop";
  main.onclick = ()=> player.on ? stopPlayer() : startPlayer(picked.size ? "sel" : "all");
  box.appendChild(main);

  const lang=document.createElement("button");
  lang.type="button"; lang.className="chip";
  lang.textContent = player.both ? "Inglês + português" : "Só inglês";
  lang.onclick=()=>{ player.both=!player.both; renderPlayer();
    if(player.on){clearTimeout(player.timer);speechSynthesis.cancel();playStep()} };
  box.appendChild(lang);

  const mk=document.createElement("button");
  mk.type="button"; mk.className="chip";
  mk.textContent = picked.size ? "Limpar seleção" : "Marcar todas";
  mk.onclick=()=>{
    picked.clear();
    if(mk.textContent==="Marcar todas") TENSES.forEach((_,i)=>picked.add(i));
    if(player.on){ player.scope = picked.size ? "sel" : "all"; player.i=0; }
    renderAll();
  };
  box.appendChild(mk);

  const st=document.createElement("span");
  st.className="plstatus";
  st.textContent = player.on
    ? (typeof player.scope==="number" ? "repetindo só esta frase"
       : (player.scope==="sel" ? "tocando "+picked.size+" selecionadas, em ciclo" : "tocando as "+TENSES.length+", em ciclo"))
    : (picked.size ? picked.size+" marcadas · o ▶ da linha toca só ela"
                   : "marque as caixas para montar sua própria lista");
  box.appendChild(st);
}

/* ========== CONTRAÇÕES ========== */
// quem + peça da frente
const CONTR_SUBJ={
 "I am":"I'm","you are":"you're","he is":"he's","we are":"we're","they are":"they're",
 "I have":"I've","you have":"you've","he has":"he's","we have":"we've","they have":"they've",
 "I had":"I'd","you had":"you'd","he had":"he'd","we had":"we'd","they had":"they'd",
 "I will":"I'll","you will":"you'll","he will":"he'll","we will":"we'll","they will":"they'll"
};
// peça da frente + not
const CONTR_NOT={
 "is not":"isn't","are not":"aren't","was not":"wasn't","were not":"weren't",
 "has not":"hasn't","have not":"haven't","had not":"hadn't","will not":"won't",
 "do not":"don't","does not":"doesn't","did not":"didn't"
};
// junta as peças quando a contração está ligada
function applyContr(slots,md){
  if(md==="que") return slots;           // pergunta não contrai
  const s=slots.slice();
  if(s[2] && s[2].w==="not"){
    const k=s[1].w+" not";
    if(CONTR_NOT[k]){
      s.splice(1,2,{w:CONTR_NOT[k],r:k,k:"aux"});
      return s;
    }
    if(s[1].w==="am"){                    // "amn't" não existe: contrai I + am
      s.splice(0,2,{w:"I'm",r:"I am",k:"aux"});
      return s;
    }
    return s;
  }
  if(s[0] && s[1] && s[0].k==="subj" && s[1].k==="aux"){
    const k=s[0].w+" "+s[1].w;
    if(CONTR_SUBJ[k]) s.splice(0,2,{w:CONTR_SUBJ[k],r:k,k:"aux"});
  }
  return s;
}

/* ========== EXPLICAÇÕES ========== */
const EXPLAIN={
 pres:{f:"QUEM + verbo (+s só no he/she/it)",
  q:"Coisas que são verdade sempre: hábitos, rotina, fatos, o que você é e faz. Não descreve este instante.",
  ex:["I work with software.","Eu trabalho com software."],
  w:"Armadilha número um do brasileiro. <b>I work</b> não quer dizer que você está trabalhando agora. Para agora, use <b>I am working</b>."},
 past:{f:"QUEM + forma de passado",
  q:"Aconteceu, terminou, e normalmente você diz quando: yesterday, last year, in 2020.",
  ex:["I worked there last year.","Eu trabalhei lá ano passado."],
  w:"Nenhuma pessoa muda a forma. Uma só para I, you, he, we, they."},
 fut:{f:"QUEM + will + forma base",
  q:"Decisão tomada na hora, previsão, promessa.",
  ex:["I will work tomorrow.","Eu vou trabalhar amanhã."],
  w:"Existe também <b>going to</b> para plano já combinado antes de falar. Este app ainda não cobre essa peça."},
 prog:{f:"QUEM + am/is/are + -ing",
  q:"Está rolando neste momento, ou numa fase temporária desta semana, deste mês.",
  ex:["I am working right now.","Eu estou trabalhando agora."],
  w:"Este é o \"estou fazendo\" do português. É esta a peça que falta quando o brasileiro erra a Rotina."},
 pprog:{f:"QUEM + was/were + -ing",
  q:"Você estava no meio de algo quando outra coisa cortou.",
  ex:["I was working when he called.","Eu estava trabalhando quando ele ligou."],
  w:"Quase sempre aparece junto com um passado seco: o -ing é o pano de fundo, o passado seco é o que interrompeu."},
 fprog:{f:"QUEM + will + be + -ing",
  q:"Num certo momento do futuro, você vai estar no meio disso.",
  ex:["I will be working at 8.","Eu vou estar trabalhando às 8."],
  w:"Duas regras em fila: will endireita o be, e o be pede -ing. Nenhuma regra nova."},
 perf:{f:"QUEM + have/has + forma acabada",
  q:"Aconteceu em algum momento e ainda importa agora, ou começou antes e continua valendo.",
  ex:["I have worked here for five years.","Eu trabalho aqui há cinco anos."],
  w:"Se você disser <b>quando</b> exatamente (yesterday, in 2020), esta peça não pode ser usada. Aí é Passado seco. É a regra que mais derruba gente em prova."},
 pperf:{f:"QUEM + had + forma acabada",
  q:"Já tinha acontecido antes de outra coisa que também é passado.",
  ex:["I had worked there before I moved.","Eu tinha trabalhado lá antes de me mudar."],
  w:"had é igual para todo mundo. Sem exceção, sem -s."},
 fperf:{f:"QUEM + will + have + forma acabada",
  q:"Vai estar concluído até um ponto marcado do futuro.",
  ex:["By June I will have worked here for a year.","Até junho eu vou ter trabalhado aqui um ano."],
  w:"Fila de três peças, mesmas regras de sempre: will pede base, have pede a forma acabada."},
 perfprog:{f:"QUEM + have/has + been + -ing",
  q:"Começou lá atrás, não parou, e o que interessa é a duração.",
  ex:["I have been working since 6 a.m.","Eu venho trabalhando desde as 6."],
  w:"Diferença para <b>Já fiz</b>: aquela olha o resultado, esta olha o tempo correndo. <b>been</b> é só o be na forma acabada — ele obedeceu ao have e continuou mandando no verbo."}
};

function openExplain(i){
  const tn=TENSES[i], v=VERBS[vi], d=EXPLAIN[tn.id];
  const b=build(v,pi,tn.id,mode);
  $("ovBody").innerHTML=
    '<h2 id="ovTitle">'+tn.t+'</h2><p class="sub">'+tn.s+'</p>'+
    '<h3>Montagem</h3><div class="formula">'+d.f+'</div>'+
    '<h3>Com o verbo escolhido</h3><div class="formula">'+sentence(b,mode)+'<br>'+sentenceLabel(b)+'</div>'+
    '<h3>Quando usar</h3><p>'+d.q+'</p>'+
    '<h3>Exemplo</h3><div class="ex"><div class="e">'+d.ex[0]+
      ' <button class="spk" type="button" data-say="'+d.ex[0]+'">🔊</button></div>'+
      '<div class="p">'+d.ex[1]+'</div></div>'+
    '<h3>Preste atenção nisto</h3><div class="warn"><p>'+d.w+'</p></div>';
  $("ov").hidden=false;
}
function closeExplain(){ $("ov").hidden=true; }

/* ========== SELEÇÃO DE FRASES ========== */
const picked=new Set();

/* ========== ESTADO ========== */
let vi=0, pi=2, ti=0, mode="aff", rate=1, showPhon=false, contr=false, grp="all", lastEn="";

/* ========== VOZ ========== */
const HAS_TTS = typeof window!=="undefined" && "speechSynthesis" in window;
let voices=[];
function loadVoices(){ voices = HAS_TTS ? (speechSynthesis.getVoices()||[]) : []; }
if(HAS_TTS){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }

function speak(text){
  if(!HAS_TTS || !text) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-US"; u.rate=rate; u.pitch=1;
  const v = voices.find(x=>/^en[-_]US/i.test(x.lang)) || voices.find(x=>/^en/i.test(x.lang));
  if(v) u.voice=v;
  speechSynthesis.speak(u);
}
// qualquer elemento com data-say fala ao ser clicado
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-say]");
  if(b) speak(b.getAttribute("data-say"));
});

/* ========== MONTAGEM ========== */
// devolve {slots:[{w,r,k}], rules:["texto",...], pt:"...", note:"..."}
function build(v,p,tid,md,useContr){
  const P=PEOPLE[p], base=v.en[0], s3=v.en[1], ing=v.en[2], pst=v.en[3], done=v.en[4];
  const S={w:P.en,r:"quem",k:"subj"};
  const A=(w,r)=>({w,r,k:"aux"});
  const V=(w,r)=>({w,r,k:"verb"});
  let slots=[], rules=[], pt="", note="";
  const R_ING=w=>w+" pede -ing";
  const R_DONE=w=>w+" pede a forma acabada";
  const R_BASE="will pede a forma base";

  switch(tid){
    case "pres":
      slots=[S, V(p===2?s3:base, p===2?"+s":"base")];
      pt=P.pt+" "+v.pres[p];
      note = p===2
        ? "Não tem palavra da frente. Por isso o -s cai no próprio verbo."
        : "Não tem palavra da frente e o -s só existe no he/she/it. Verbo puro.";
      break;
    case "past":
      slots=[S, V(pst,"passado")];
      pt=P.pt+" "+v.past[p];
      note="Uma forma só para todo mundo. Ninguém muda.";
      break;
    case "fut":
      slots=[S, A("will","futuro"), V(base,"base")];
      rules=[R_BASE];
      pt=P.pt+" "+IR_P[p]+" "+v.pt[0];
      note="will nunca muda de forma, para nenhuma pessoa.";
      break;
    case "prog":
      slots=[S, A(BE_PRES[p],"be agora"), V(ing,"-ing")];
      rules=[R_ING(BE_PRES[p])];
      pt=P.pt+" "+ESTAR_P[p]+" "+v.pt[1];
      note="be é o único que muda bastante: am / is / are.";
      break;
    case "pprog":
      slots=[S, A(BE_PAST[p],"be passado"), V(ing,"-ing")];
      rules=[R_ING(BE_PAST[p])];
      pt=P.pt+" "+ESTAR_I[p]+" "+v.pt[1];
      note="Mesmo bloco de antes, só que o be foi para o passado.";
      break;
    case "fprog":
      slots=[S, A("will","futuro"), A("be","base"), V(ing,"-ing")];
      rules=[R_BASE, R_ING("be")];
      pt=P.pt+" "+IR_P[p]+" estar "+v.pt[1];
      note="Duas regras em fila: will endireita o be, e o be pede -ing.";
      break;
    case "perf":
      slots=[S, A(HAVE[p],"have"), V(done,"acabado")];
      rules=[R_DONE(HAVE[p])];
      pt=P.pt+" "+TER_P[p]+" "+v.pt[2];
      note="O -s da 3ª pessoa subiu para o has. O verbo ficou parado.";
      break;
    case "pperf":
      slots=[S, A("had","have passado"), V(done,"acabado")];
      rules=[R_DONE("had")];
      pt=P.pt+" "+TER_I[p]+" "+v.pt[2];
      note="had é igual para todo mundo.";
      break;
    case "fperf":
      slots=[S, A("will","futuro"), A("have","base"), V(done,"acabado")];
      rules=[R_BASE, R_DONE("have")];
      pt=P.pt+" "+IR_P[p]+" ter "+v.pt[2];
      note="Fila de três: will → have → forma acabada.";
      break;
    case "perfprog":
      slots=[S, A(HAVE[p],"have"), A("been","acabado"), V(ing,"-ing")];
      rules=[R_DONE(HAVE[p]), R_ING("been")];
      pt=P.pt+" "+TER_P[p]+" estado "+v.pt[1];
      note="As duas regras se cruzam: have transforma be em been, e been continua pedindo -ing.";
      break;
  }

  // negativa e pergunta
  if(md!=="aff"){
    const hasAux = slots.length>2 || (tid!=="pres" && tid!=="past");
    if(hasAux){
      if(md==="neg"){
        slots.splice(2,0,A("not","nega"));
        rules=rules.slice(); // as regras seguem valendo
        pt=pt.replace(P.pt+" ", P.pt+" não ");
        note="not entra logo depois da primeira palavra da frente. O resto não se mexe.";
      }else{
        const a=slots[1]; slots=[a,{...slots[0],r:"quem"},...slots.slice(2)];
        pt=pt.charAt(0).toUpperCase()+pt.slice(1);
        note="Na pergunta, a primeira palavra da frente pula para o começo. Em português não existe essa troca.";
      }
    }else{
      // entra o do
      const dw = tid==="past" ? "did" : DO_PRES[p];
      if(md==="neg"){
        slots=[S, A(dw,"do vazio"), A("not","nega"), V(base,"base")];
        rules=[dw+" pede a forma base"];
        pt=P.pt+" não "+(tid==="past"?v.past[p]:v.pres[p]);
        note="Não havia palavra da frente, então entrou o do. Repare: o -s (ou o passado) subiu para ele e o verbo voltou à forma base.";
      }else{
        slots=[A(dw,"do vazio"), S, V(base,"base")];
        rules=[dw+" pede a forma base"];
        pt=(P.pt.charAt(0).toUpperCase()+P.pt.slice(1))+" "+(tid==="past"?v.past[p]:v.pres[p]);
        note="Sem palavra da frente não há o que pular para a frente. O do entra só para ocupar o lugar.";
      }
    }
  }
  const on = (useContr===undefined) ? contr : useContr;
  if(on){
    const before=slots.length;
    slots=applyContr(slots,md);
    if(slots.length<before){
      note += (note?" ":"") + "As duas primeiras peças viraram uma só. A regra não mudou — só o jeito de escrever.";
    }
  }
  return {slots,rules,pt,note};
}

function sentence(b,md){
  let t=b.slots.map(s=>s.w).join(" ");
  t=t.charAt(0).toUpperCase()+t.slice(1);
  return t + (md==="que" ? "?" : ".");
}

/* ========== RENDER ========== */
const $=id=>document.getElementById(id);

function renderMachine(){
  const v=VERBS[vi], b=build(v,pi,TENSES[ti].id,mode);
  const track=$("track"); track.innerHTML="";
  // regras aparecem entre as peças, a partir da primeira palavra da frente
  let ri=0;
  b.slots.forEach((s,i)=>{
    const d=document.createElement("div");
    d.className="slot "+s.k;
    d.innerHTML='<span class="w"></span><span class="r"></span>';
    d.querySelector(".w").textContent=s.w;
    d.querySelector(".r").textContent=s.r;
    if(showPhon){
      const idx=v.en.indexOf(s.w);
      const p = s.k==="verb" && idx>-1 ? phonForm(v,idx) : phonWord(s.w);
      if(p){const e=document.createElement("span");e.className="ph";e.textContent=p;d.appendChild(e)}
    }
    track.appendChild(d);
    const next=b.slots[i+1];
    if(next && s.k==="aux" && s.w!=="not" && ri<b.rules.length){
      const r=document.createElement("div");
      r.className="rule"; r.textContent="→ "+b.rules[ri++];
      track.appendChild(r);
    }
  });
  const en=sentence(b,mode); lastEn=en;
  $("enTxt").innerHTML="";
  const t1=document.createElement("div"); t1.textContent=en; $("enTxt").appendChild(t1);
  if(showPhon){
    const ps=b.slots.map(s=>{
      const idx=v.en.indexOf(s.w);
      return (s.k==="verb"&&idx>-1) ? phonForm(v,idx) : phonWord(s.w);
    }).filter(Boolean).join(" · ");
    const t2=document.createElement("span"); t2.className="ph"; t2.textContent=ps;
    $("enTxt").appendChild(t2);
  }
  $("hearBtn").setAttribute("data-say", en);
  $("audiowarn").hidden = HAS_TTS;
  $("ptTxt").textContent = sentenceLabel(b);
  $("note").textContent = b.note;
}
function sentenceLabel(b,m){
  m=m||mode;
  let t=b.pt.trim();
  t=t.charAt(0).toUpperCase()+t.slice(1);
  return t + (m==="que"?"?":".");
}

function renderForms(){
  const v=VERBS[vi];
  const keys=["base","+s (he/she/it)","-ing","passado","acabado"];
  $("forms").innerHTML=v.en.map((w,i)=>
    '<div class="form"><div class="k">'+keys[i]+'</div><div class="v">'+w+'</div>'+
    (showPhon?'<span class="ph">'+phonForm(v,i)+'</span>':'')+
    '<button class="spk" type="button" data-say="'+w+'" aria-label="Ouvir '+w+'">🔊</button></div>').join("");
  $("legend").hidden=!showPhon;
  if(showPhon){
    $("legend").innerHTML=
      '<b>MAIÚSCULA</b> = sílaba forte &nbsp;·&nbsp; <b>R</b> = r americano, língua enrolada, nunca vibrado<br>'+
      '<b>TH</b> = língua entre os dentes &nbsp;·&nbsp; <b>H</b> = sopro &nbsp;·&nbsp; <b>â</b> = som fraco, quase engolido<br>'+
      'A terminação <b>-s</b> tem 3 sons e a <b>-ed</b> também. Não se decora: '+
      'depois de som surdo (p, t, k, f) sai <b>s</b> / <b>t</b>; depois de som sonoro sai <b>z</b> / <b>d</b>; '+
      'e depois de sibilante ou de t/d entra uma vogal: <b>-iz</b> / <b>-id</b>. É a mesma lógica das duas.';
  }
  $("irrNote").textContent = v.irr
    ? "Verbo irregular: o passado e a forma acabada fogem da regra. As outras três seguem sempre o padrão."
    : "Verbo regular: passado e forma acabada são os dois iguais, sempre com -ed.";
}

function renderTable(){
  const v=VERBS[vi];
  $("tbl").innerHTML=TENSES.map((tn,i)=>{
    const b=build(v,pi,tn.id,mode), en=sentence(b,mode);
    const ph = showPhon ? '<span class="ph">'+b.slots.map(s=>{
        const idx=v.en.indexOf(s.w);
        return (s.k==="verb"&&idx>-1) ? phonForm(v,idx) : phonWord(s.w);
      }).filter(Boolean).join(" · ")+'</span>' : '';
    return '<tr data-row="'+i+'">'+
      '<td class="pick"><input type="checkbox" data-pick="'+i+'"'+(picked.has(i)?' checked':'')+
        ' aria-label="Incluir '+TENSES[i].t+' no loop"></td>'+
      '<td class="en">'+en+ph+'</td><td class="pt">'+sentenceLabel(b)+'</td>'+
      '<td class="act">'+
      '<button class="why" type="button" data-explain="'+i+'" aria-label="Explicar">?</button>'+
      '<button class="rowplay" type="button" data-play="'+i+'" aria-label="Repetir esta frase em loop">▶</button>'+
      '<button class="spk" type="button" data-say="'+en+'" aria-label="Ouvir">🔊</button></td></tr>';
  }).join("");
  if(player.on) highlightRow(player.items[player.i] ? player.items[player.i].row : -1);
}

function inGroup(v,g){
  if(g==="all")  return true;
  if(g==="flag") return !!(hist[v.en[0]] && hist[v.en[0]].f);
  if(g==="seen") return !!hist[v.en[0]];
  return v.g===g;
}
function renderGroups(){
  const box=$("groups"); box.innerHTML="";
  GROUPS.forEach(g=>{
    const n = g.id==="all" ? VERBS.length : VERBS.filter(v=>inGroup(v,g.id)).length;
    const b=document.createElement("button");
    b.className="chip"; b.type="button"; b.setAttribute("aria-pressed", g.id===grp);
    b.innerHTML="<span></span><small></small>";
    b.querySelector("span").textContent=g.t+" ("+n+")";
    b.querySelector("small").textContent=g.s;
    b.onclick=()=>{grp=g.id;renderVerbs();renderGroups()};
    box.appendChild(b);
  });
}

function renderVerbs(){
  const q=$("search").value.trim().toLowerCase();
  const box=$("verbs"); box.innerHTML="";
  // já vem em ordem alfabética na base
  VERBS.forEach((v,i)=>{
    if(grp!=="all" && !inGroup(v,grp)) return;
    if(q && !v.en[0].includes(q) && !v.pt[0].toLowerCase().includes(q)) return;
    const b=document.createElement("button");
    b.className="chip"; b.type="button";
    b.setAttribute("aria-pressed", i===vi);
    b.innerHTML="<span></span><small></small>";
    b.querySelector("span").textContent=v.en[0];
    b.querySelector("small").textContent=v.pt[0];
    b.onclick=()=>{vi=i;markOpened(v.en[0]);renderAll()};
    box.appendChild(b);
  });
  if(!box.children.length) box.innerHTML='<p class="note">Nenhum verbo com esse filtro. Troque o grupo ou apague a busca.</p>';
}

function renderPeople(){
  $("people").innerHTML="";
  PEOPLE.forEach((p,i)=>{
    const b=document.createElement("button");
    b.className="chip"; b.type="button"; b.setAttribute("aria-pressed", i===pi);
    b.innerHTML="<span></span><small></small>";
    b.querySelector("span").textContent=p.en;
    b.querySelector("small").textContent=p.pt;
    b.onclick=()=>{pi=i;renderAll()};
    $("people").appendChild(b);
  });
}

function renderTenses(){
  $("tenses").innerHTML="";
  TENSES.forEach((t,i)=>{
    const b=document.createElement("button");
    b.className="chip"; b.type="button"; b.setAttribute("aria-pressed", i===ti);
    b.innerHTML="<span></span><small></small>";
    b.querySelector("span").textContent=t.t;
    b.querySelector("small").textContent=t.s;
    b.onclick=()=>{ti=i;renderAll()};
    $("tenses").appendChild(b);
  });
}

function renderModes(){
  $("modes").innerHTML="";
  MODES.forEach(m=>{
    const b=document.createElement("button");
    b.className="chip"; b.type="button"; b.setAttribute("aria-pressed", m.id===mode);
    b.textContent=m.t;
    b.onclick=()=>{mode=m.id;renderAll()};
    $("modes").appendChild(b);
  });
}

function renderAll(){
  renderMachine(); renderForms(); renderTable();
  renderVerbs(); renderGroups(); renderPeople(); renderTenses(); renderModes(); renderFlagBtn();
  if(player.on){
    player.items=currentItems();
    if(!player.items.length){ player.scope="all"; player.items=currentItems(); }
    if(player.i>=player.items.length) player.i=0;
  }
  renderPlayer();
}

/* velocidade contínua */
function applyRate(){
  rate=parseFloat($("rateInput").value);
  $("rateOut").textContent=rate.toFixed(2)+"×";
}
$("rateInput").addEventListener("input",applyRate);
$("rateTest").onclick=()=>speak(lastEn);
applyRate();

/* caixas de seleção */
document.addEventListener("change",e=>{
  const c=e.target.closest("[data-pick]");
  if(!c) return;
  const n=parseInt(c.getAttribute("data-pick"),10);
  c.checked ? picked.add(n) : picked.delete(n);
  if(player.on && player.scope!=="number"){ player.scope = picked.size ? "sel" : "all"; player.i=0; }
  renderAll();
});

/* botão ? de cada linha */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-explain]");
  if(b) openExplain(parseInt(b.getAttribute("data-explain"),10));
});
$("ovClose").onclick=closeExplain;
$("ov").addEventListener("click",e=>{ if(e.target===$("ov")) closeExplain(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeExplain(); });

// ▶ de cada linha: repete só aquela frase, em ciclo
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-play]");
  if(!b) return;
  const n=parseInt(b.getAttribute("data-play"),10);
  if(player.on && player.scope===n) stopPlayer(); else startPlayer(n);
});

/* ========== TEMA E FONÉTICA ========== */
function setTheme(t){
  document.documentElement.setAttribute("data-theme",t);
  $("themeBtn").textContent = t==="dark" ? "☀️ Tema claro" : "🌙 Tema escuro";
}
$("themeBtn").onclick=()=>{
  const cur=document.documentElement.getAttribute("data-theme");
  setTheme(cur==="dark" ? "light" : "dark");
};
setTheme(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

$("phonBtn").onclick=()=>{
  showPhon=!showPhon;
  $("phonBtn").setAttribute("aria-pressed",showPhon);
  renderAll();
};

/* abas: ver bloco no fim do arquivo */

/* ========== TREINAR ========== */
const train={queue:[],goal:12,right:0,wrong:0,cur:null,revealed:false,allVerbs:true};

function norm(s){
  return (s||"").toLowerCase().replace(/[’´`]/g,"'")
    .replace(/[.,!?;:]/g,"").replace(/\s+/g," ").trim();
}
function pickCard(){
  const v = train.allVerbs ? Math.floor(Math.random()*VERBS.length) : vi;
  const p = Math.floor(Math.random()*PEOPLE.length);
  const pool = picked.size ? Array.from(picked) : TENSES.map((_,i)=>i);
  const t = pool[Math.floor(Math.random()*pool.length)];
  return {v,p,t};
}
function cardData(c){
  const v=VERBS[c.v];
  const b     = build(v,c.p,TENSES[c.t].id,"aff",contr);   // como será mostrado
  const bPlain= build(v,c.p,TENSES[c.t].id,"aff",false);
  const bShort= build(v,c.p,TENSES[c.t].id,"aff",true);
  return {v,b,
    en:sentence(b,"aff"),
    alts:[sentence(bPlain,"aff"), sentence(bShort,"aff")],
    pt:sentenceLabel(b,"aff")};
}
function renderScope(){
  const box=$("trainScope"); box.innerHTML="";
  const a=document.createElement("button");
  a.type="button"; a.className="chip";
  a.textContent = train.allVerbs ? "Verbos: todos os 100" : "Verbos: só "+VERBS[vi].en[0];
  a.onclick=()=>{train.allVerbs=!train.allVerbs;renderScope()};
  box.appendChild(a);
  const s=document.createElement("span");
  s.className="plstatus";
  s.textContent = picked.size
    ? "Formas: as "+picked.size+" que você marcou na aba Montar"
    : "Formas: as 10 (marque caixas na aba Montar para restringir)";
  box.appendChild(s);
}
function startTrain(){
  train.queue=[]; train.right=0; train.wrong=0;
  for(let i=0;i<train.goal;i++) train.queue.push(pickCard());
  $("trainSetup").hidden=true; $("trainEnd").hidden=true; $("trainCard").hidden=false;
  nextCard();
}
function nextCard(){
  train.cur=train.queue.shift();
  if(!train.cur){ endTrain(); return; }
  train.revealed=false;
  const d=cardData(train.cur);
  $("trainPrompt").textContent=d.pt;
  $("trainHint").textContent=TENSES[train.cur.t].t+" · "+PEOPLE[train.cur.p].en+" · "+d.v.en[0];
  $("trainInput").value=""; $("trainFeed").hidden=true; $("trainFeed").innerHTML="";
  $("trainCheck").textContent="Verificar";
  $("trainSkip").hidden=false;
  updateProg();
  $("trainInput").focus();
}
function updateProg(){
  const pct=Math.round(100*train.right/train.goal);
  $("trainBar").style.width=pct+"%";
  $("trainCount").textContent=train.right+" de "+train.goal+" certas · "+train.wrong+" erros · "+
    (train.queue.length+1)+" na fila";
}
function wordLine(words,cls){
  return '<div class="wordline">'+words.map(w=>'<span class="wd '+cls(w[1])+'">'+w[0]+'</span>').join("")+'</div>';
}
function checkAnswer(reveal){
  const d=cardData(train.cur);
  const given=$("trainInput").value;
  const ok = !reveal && d.alts.some(a=>norm(a)===norm(given));
  train.revealed=true;
  if(ok){ train.right++; markRight(d.v.en[0]); }
  else{
    train.wrong++; markWrong(d.v.en[0]);
    const pos=Math.min(3,train.queue.length);
    train.queue.splice(pos,0,{v:train.cur.v,p:train.cur.p,t:train.cur.t});
  }
  const exp=d.en.replace(/[.?]/g,"").split(" ");
  const giv=norm(given).split(" ").filter(Boolean);
  const expMarked=exp.map((w,i)=>[w, giv[i] && norm(giv[i])===norm(w) ? "ok":"miss"]);
  const givMarked=giv.map((w,i)=>[w, exp[i] && norm(exp[i])===norm(w) ? "ok":"bad"]);

  let html='<div class="fb"><div class="verdict '+(ok?"right":"wrongv")+'">'+
    (ok?"Certo.":(reveal?"Resposta:":"Ainda não. Ela volta daqui a pouco."))+'</div>';
  if(!ok && giv.length) html+='<div class="lbl">Você escreveu</div>'+wordLine(givMarked,c=>c);
  html+='<div class="lbl">Montagem correta</div>'+wordLine(expMarked,c=>ok?"ok":c);
  if(d.b.rules.length) html+='<div class="lbl">Regra que vale aqui</div><div class="formula">'+
    d.b.rules.map(r=>"→ "+r).join("<br>")+'</div>';
  html+='<div style="margin-top:14px"><button class="spk" type="button" data-say="'+d.en+'">🔊 ouvir</button></div>';
  html+='</div>';
  $("trainFeed").innerHTML=html; $("trainFeed").hidden=false;
  $("trainCheck").textContent="Próxima";
  $("trainSkip").hidden=true;
  updateProg();
  speak(d.en);
}
function endTrain(){
  $("trainCard").hidden=true; $("trainEnd").hidden=false;
  const total=train.right+train.wrong;
  const pct = total ? Math.round(100*train.right/total) : 0;
  $("trainStats").textContent =
    train.goal+" frases certas · "+train.wrong+" erros pelo caminho · "+pct+"% de acerto na primeira tentativa.";
}
$("trainStart").onclick=startTrain;
$("trainAgain").onclick=startTrain;
$("trainCheck").onclick=()=>{ train.revealed ? nextCard() : checkAnswer(false); };
$("trainSkip").onclick=()=>checkAnswer(true);
$("trainInput").addEventListener("keydown",e=>{
  if(e.key==="Enter"){ e.preventDefault(); train.revealed ? nextCard() : checkAnswer(false); }
});

$("contrBtn").onclick=()=>{
  contr=!contr;
  $("contrBtn").setAttribute("aria-pressed",contr);
  renderAll();
};

$("search").addEventListener("input",renderVerbs);


/* ========================================================
   HISTÓRICO NO NAVEGADOR
   guarda: quantas vezes abriu, acertos, erros, marca de atenção
   ======================================================== */
const HKEY="maquina-de-verbos:v1";
let hist={}, histFilter="all", storageOK=true;

function loadHist(){
  try{ hist=JSON.parse(localStorage.getItem(HKEY))||{}; }
  catch(e){ hist={}; storageOK=false; }
}
function saveHist(){
  try{ localStorage.setItem(HKEY,JSON.stringify(hist)); }
  catch(e){ storageOK=false; }
}
function rec(base){
  return hist[base] || (hist[base]={o:0,r:0,w:0,f:0});
}
function markOpened(base){ rec(base).o++; saveHist(); }
function markRight(base){ rec(base).r++; saveHist(); }
function markWrong(base){
  const h=rec(base); h.w++;
  if(h.w>=2) h.f=1;              // dois erros e ele sobe sozinho para atenção
  saveHist();
}
function toggleFlag(base){
  const h=rec(base); h.f=h.f?0:1; saveHist();
}

function renderFlagBtn(){
  const b=$("flagBtn"), base=VERBS[vi].en[0], h=hist[base];
  const on=!!(h&&h.f);
  b.setAttribute("aria-pressed",on);
  b.textContent = on ? "★ Marcado para atenção" : "☆ Marcar atenção";
}
$("flagBtn") && ($("flagBtn").onclick=()=>{ toggleFlag(VERBS[vi].en[0]); renderFlagBtn(); renderGroups(); });

function renderHist(){
  const rows=Object.keys(hist)
    .map(k=>({k,...hist[k],v:VERBS.find(v=>v.en[0]===k)}))
    .filter(r=>r.v)
    .filter(r=> histFilter==="flag" ? r.f : (histFilter==="err" ? r.w>0 : true))
    .sort((a,b)=> (b.f-a.f) || (b.w-a.w) || a.k.localeCompare(b.k));

  $("histTbl").innerHTML = rows.length ? rows.map(r=>
    '<tr class="'+(r.f?'flagged':'')+'">'+
    '<td class="en">'+r.k+'<br><span class="pt" style="font-weight:400">'+r.v.pt[0]+'</span></td>'+
    '<td class="mini">'+r.o+'</td><td class="mini">'+r.r+'</td><td class="mini">'+r.w+'</td>'+
    '<td class="act"><button class="chip star" type="button" data-flag="'+r.k+'" aria-pressed="'+(r.f?'true':'false')+'">'+
      (r.f?'★':'☆')+'</button></td></tr>'
  ).join("") : '<tr><td colspan="5" class="pt">Nada aqui ainda. Abra verbos na aba Montar ou faça uma sessão em Treinar.</td></tr>';

  const tot=Object.keys(hist).length;
  const fl=Object.values(hist).filter(x=>x.f).length;
  const er=Object.values(hist).reduce((a,x)=>a+x.w,0);
  $("histSummary").textContent = tot+" verbos no histórico · "+fl+" marcados para atenção · "+er+" erros somados";
  $("histWarn").textContent = storageOK ? "" :
    "Este navegador está bloqueando o armazenamento local, então o histórico some ao fechar a aba. Hospedado no GitHub Pages ou aberto de um servidor local, ele grava normalmente.";

  const box=$("histFilter"); box.innerHTML="";
  [{id:"all",t:"Todos"},{id:"err",t:"Com erro"},{id:"flag",t:"Só atenção"}].forEach(f=>{
    const b=document.createElement("button");
    b.className="chip"; b.type="button"; b.textContent=f.t;
    b.setAttribute("aria-pressed", f.id===histFilter);
    b.onclick=()=>{histFilter=f.id;renderHist()};
    box.appendChild(b);
  });
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-flag]");
  if(!b) return;
  toggleFlag(b.getAttribute("data-flag"));
  renderHist(); renderGroups(); renderFlagBtn();
});
$("histClear").onclick=()=>{
  if(!confirm("Apagar todo o histórico? Isso não volta.")) return;
  hist={}; saveHist(); renderHist(); renderGroups(); renderFlagBtn();
};
$("histClearFlags").onclick=()=>{
  Object.values(hist).forEach(h=>h.f=0);
  saveHist(); renderHist(); renderGroups(); renderFlagBtn();
};

/* ========================================================
   PRONÚNCIA
   ======================================================== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let srTargetEn="", srBusy=false;

function srPick(){
  const pool = picked.size ? Array.from(picked) : TENSES.map((_,i)=>i);
  const t = pool[Math.floor(Math.random()*pool.length)];
  const p = Math.floor(Math.random()*PEOPLE.length);
  const v = VERBS[vi];
  const b = build(v,p,TENSES[t].id,"aff",contr);
  srTargetEn = sentence(b,"aff");
  $("srTarget").textContent = srTargetEn;
  $("srPhon").textContent = b.slots.map(s=>{
    const i=v.en.indexOf(s.w);
    return (s.k==="verb"&&i>-1) ? phonForm(v,i) : phonWord(s.w);
  }).filter(Boolean).join(" · ") + "   —   " + sentenceLabel(b,"aff");
  $("srFeed").hidden=true; $("srFeed").innerHTML="";
}
function srScore(said){
  const alvo = norm(srTargetEn).replace(/'/g,"").split(" ");
  const dito = norm(said).replace(/'/g,"").split(" ").filter(Boolean);
  const marks = alvo.map((w,i)=>[w, dito[i]===w ? "ok" : (dito.includes(w) ? "miss" : "bad")]);
  const acertos = marks.filter(x=>x[1]==="ok").length;
  return {marks, pct: Math.round(100*acertos/alvo.length), dito};
}
function srShow(said,err){
  let html='<div class="fb">';
  if(err){
    html+='<div class="verdict wrongv">'+err+'</div>';
  }else{
    const r=srScore(said);
    const cls = r.pct>=90?"good":(r.pct>=60?"mid":"bad");
    html+='<div class="score '+cls+'">'+r.pct+'%</div>';
    html+='<div class="lbl">O reconhecedor entendeu</div>'+
          '<div class="wordline">'+r.dito.map(w=>'<span class="wd">'+w+'</span>').join("")+'</div>';
    html+='<div class="lbl">Palavra por palavra</div>'+
          '<div class="wordline">'+r.marks.map(x=>'<span class="wd '+x[1]+'">'+x[0]+'</span>').join("")+'</div>';
    html+='<p class="note" style="margin-top:10px">Laranja é o que não bateu. Pode ser pronúncia, mas também pode ser só o microfone — repita antes de concluir que errou.</p>';
  }
  html+='</div>';
  $("srFeed").innerHTML=html; $("srFeed").hidden=false;
}
function srStart(){
  if(!SR){ srShow("", "Este navegador não reconhece voz. Use Chrome ou Edge."); return; }
  if(srBusy) return;
  srBusy=true;
  $("srMic").classList.add("rec"); $("srMic").textContent="🎤 Ouvindo…";
  const r=new SR();
  r.lang="en-US"; r.interimResults=false; r.maxAlternatives=3;
  r.onresult=e=>{
    const alts=Array.from(e.results[0]).map(a=>a.transcript);
    // fica com a alternativa que mais se parece com o alvo
    let best=alts[0], bestN=-1;
    alts.forEach(a=>{
      const n=norm(a).split(" ").filter(w=>norm(srTargetEn).split(" ").includes(w)).length;
      if(n>bestN){bestN=n;best=a}
    });
    srShow(best,null);
  };
  r.onerror=ev=>{
    const msg = ev.error==="not-allowed"
      ? "O navegador bloqueou o microfone. Libere a permissão e tente de novo."
      : (ev.error==="network" ? "O reconhecimento precisa de internet — ele roda no servidor do navegador, não na sua máquina."
      : "Não deu para ouvir. Tente de novo.");
    srShow("",msg);
  };
  r.onend=()=>{ srBusy=false; $("srMic").classList.remove("rec"); $("srMic").textContent="🎤 Falar"; };
  try{ r.start(); }catch(e){ srBusy=false; $("srMic").classList.remove("rec"); $("srMic").textContent="🎤 Falar"; }
}
$("srMic").onclick=srStart;
$("srModel").onclick=()=>speak(srTargetEn);
$("srNext").onclick=srPick;

/* ========================================================
   ABAS (agora quatro)
   ======================================================== */
function showTab(which){
  const map={main:"viewMain",train:"viewTrain",speak:"viewSpeak",hist:"viewHist"};
  Object.entries(map).forEach(([k,id])=>{ $(id).hidden = (k!==which); });
  [["main","tabMain"],["train","tabTrain"],["speak","tabSpeak"],["hist","tabHist"]]
    .forEach(([k,id])=>$(id).setAttribute("aria-selected", k===which));
  if(which!=="main") stopPlayer(true);
  if(which==="hist") renderHist();
  if(which==="speak"){
    srPick();
    $("srWarn").textContent = SR
      ? "O reconhecimento de voz roda no servidor do navegador, então esta aba precisa de internet e de HTTPS. No GitHub Pages funciona; abrindo o arquivo direto do disco, não."
      : "Este navegador não tem reconhecimento de voz. Chrome e Edge têm; Firefox e Safari, não.";
  }
  window.scrollTo({top:0,behavior:"instant"});
}
$("tabMain").onclick=()=>showTab("main");
$("tabTrain").onclick=()=>{ showTab("train"); renderScope(); };
$("tabSpeak").onclick=()=>showTab("speak");
$("tabHist").onclick=()=>showTab("hist");

/* ========================================================
   CARREGAR OS VERBOS E LIGAR TUDO
   ======================================================== */
function boot(){
  loadHist();
  renderAll();
  markOpened(VERBS[vi].en[0]);
}
fetch("verbs.json")
  .then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); })
  .then(data=>{ VERBS=data; boot(); })
  .catch(err=>{
    document.getElementById("track").innerHTML=
      '<p class="note">Não consegui carregar <b>verbs.json</b>.<br><br>'+
      'Isso acontece quando o index.html é aberto direto do disco: o navegador bloqueia a leitura de arquivos vizinhos.<br><br>'+
      'Rode um servidor na pasta — <code>python3 -m http.server</code> — e abra <code>localhost:8000</code>. '+
      'No GitHub Pages funciona sem nenhum ajuste.</p>';
  });
