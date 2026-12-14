/**
 * GuidePolicy (plain-step-20261205) — one spoken next step toward *current* node.sceneGoal.
 * Pass/advance = intent ∈ successIntents (soft paraphrase OK); never CS「請輸入正確選項」.
 * Bad input is classified (empty / emoji / kaomoji / punct / laugh / keyboard / vague /
 * half / mixed / off_topic) and always answered with one colloquial sentence: what was
 * wrong, then the current ask. Door wording is fallback only when ask and hints are absent.
 * CHAT-FIRST: decide never sets showChoices.
 * Line pools in guide-lines.js.
 */
(function (global) {
  "use strict";

  var L = global.GuideLines || global.GUIDE_LINES;
  if (!L) {
    throw new Error("GuidePolicy: GuideLines must load before guide-policy.js");
  }


  function isEmojiOnly(compact) {
    if (!compact) return false;
    try {
      var stripped = compact
        .replace(/\p{Extended_Pictographic}/gu, "")
        .replace(/[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]/gu, "");
      return stripped.length === 0;
    } catch (eEmoji) {
      return false;
    }
  }

  function isKaomoji(compact) {
    if (!compact) return false;
    if (/^（[^）]{1,6}）$/.test(compact)) return true;
    if (/^\([^)]{1,14}\)$/.test(compact) && !/[a-z]{3,}/i.test(compact)) return true;
    if (/^[\^_~.\-;:=（）()´`・ω°□┻━︵╯TToO0xX]+$/.test(compact) && compact.length >= 2) return true;
    return false;
  }

  function isPunctOnly(raw) {
    return /^[\s\u3000.,!?;:'"~`…。，！？、；：「」『』（）()\[\]{}<>\/\\|@#$%^&*+=_\-]+$/.test(raw);
  }

  function isLaugh(compact) {
    return /^(哈|呵|嘻|嘿|哼|哇|咯)+$/.test(compact) || /^(lol|haha|hahaha|ha)+$/i.test(compact);
  }

  function isKeyboard(compact) {
    if (!compact) return false;
    if (/^(.)\1{3,}$/.test(compact) && !/^(哈|呵|嘻|嘿|哼|哇|咯)+$/.test(compact)) return true;
    if (/^(..)\1{2,}$/.test(compact) && compact.length >= 6 && !/[\u4e00-\u9fff]/.test(compact)) return true;
    // Real short English a player types (yep, pretty, type) is not a keyboard mash.
    if (/^(?:ok|okay|okla|hi|hey|hello|yo|yes|yeah|yep|yup|no|nah|nope|bye|huh|what|why|wait|go|stop|sure|fine|next|open|enter|push|door|hmm|um|uh|eh|oh|thx|thanks|thank|pls|please|sorry|help|skip|lol|nice|cool|good|well|yes+|no+|k|kk|continue|agree|agreed|maybe|later|letsgo|goin|comein|repeat|wtf|omg)$/i.test(compact)) return false;
    if (/^[asdfjkl;]+$/i.test(compact) || /^[qwertyuiop]+$/i.test(compact) || /^[zxcvbnm]+$/i.test(compact)) return true;
    if (/^(kk|kkk|kkkk|www|wwww)+$/i.test(compact)) return true;
    if (compact.length <= 1) {
      if (/^[推開入進停等門走好係得睇嗯啊哦噢呃唔吓咩]$/.test(compact)) return false;
      if (/[\u4e00-\u9fff]/.test(compact)) return false;
      return true;
    }
    if (/^[a-z0-9'’]+$/i.test(compact)) {
      var folded = compact.toLowerCase().replace(/['’]/g, "");
      if (/^(ok|okay|oklah|okla|hi|hey|hello|yo|yes|yeah|yep|yup|no|nah|nope|bye|huh|what|why|wait|go|stop|sure|fine|next|open|enter|push|door|hmm|um|uh|eh|oh|thx|thanks|pls|help|skip|nice|cool|good|well)$/.test(folded)) {
        return false;
      }
      if (!/[aeiou]/i.test(folded)) return true;
    }
    return false;
  }

  /** Non-speech input. Empty string when the player actually said something. */
  function faultOf(text) {
    var raw = String(text || "").trim();
    if (!raw) return "empty";
    var compact = raw.replace(/\s+/g, "");
    if (isEmojiOnly(compact)) return "emoji";
    if (isKaomoji(compact)) return "kaomoji";
    if (isPunctOnly(raw)) return "punct";
    if (isLaugh(compact)) return "laugh";
    if (isKeyboard(compact)) return "keyboard";
    return "";
  }

  function looksNonsense(text) {
    return !!faultOf(text);
  }

  var FAMILY_RES = [
    ["enter_door", /推門|推們|開門|開個門|入去|入嚟|行入|踏入|推開|進去|想入|要入|let\s*me\s*in|open\s*the\s*door/i],
    ["wait", /停低|停底|等等|等陣|等吓|等一陣|等一等|未準備|未敢|企定|猶豫|hold\s*on|\bwait\b/i],
    ["agree", /應承|應撐|應成|應乘|應程|答應|同意|繼續|好呀|好啊|得啦|ok\s*lah|\bokay\b/i],
    ["refuse", /唔入|唔得|走先|想走|要走|唔要|算啦|離開|唔制|\bbye\b/i],
    ["flirt", /企近|靠近|坐近|埋嚟|鐘意你|中意你|再近|come\s*closer/i],
    ["challenge", /點解|頂真|頂嘴|你敢|憑乜|怕咩/],
    ["ask_want", /你想我點|你想點|點做|應該點|做咩|做乜|點算|so\s*what|what'?s\s*up/i],
    ["off_topic", /天氣|食飯|食咗|幾點|午餐|晚餐|\blunch\b|\bdinner\b|\bweather\b/i],
    ["apologize", /對唔住|唔好意思|\bsorry\b|道歉/i],
    ["ask_memory", /你記得|頭先嗰|之前講|聽到未/]
  ];

  function detectFamilies(text) {
    var heard = String(text || "");
    if (global.IntentPatterns && typeof global.IntentPatterns.foldHomophone === "function") {
      try { heard = global.IntentPatterns.foldHomophone(heard); } catch (eFold) {}
    }
    var found = [];
    var i;
    for (i = 0; i < FAMILY_RES.length; i++) {
      if (FAMILY_RES[i][1].test(heard)) found.push(FAMILY_RES[i][0]);
    }
    return found;
  }

  function detectMixed(text) {
    var found = detectFamilies(text);
    return found.length >= 2 ? found : [];
  }

  function nonsensePoolFor(strategy) {
    if (strategy === "callout") return L.NONSENSE_CALLOUT || L.CALLOUT_REPLIES;
    if (strategy === "pressure") return L.NONSENSE_PRESSURE || L.PRESSURE_REPLIES;
    return L.NONSENSE_HINT || L.HINT_REPLIES;
  }

  var SCOLD_RE = /聽唔明|亂打|亂碼|砸字|砸鍵盤|無意義|夠喇|最後一次|我唔猜|再講一次|返主題|下一句要實|當你未答|當未答|離題|唔好再砸/;

  /** Playtest + live: reply names the bad input without scolding. */
  function hasWrongAck(reply) {
    return /未打字|表情|符號|標點|笑完|笑咗|未睇明|睇唔清|太短|太闊|未講完|半句|兩樣|講開|而家揀|話我知/.test(String(reply || ""));
  }

  function wrongAckCue(kind, strategy) {
    var bucket = (L.FAULT_LEADS && L.FAULT_LEADS[kind]) || (L.FAULT_LEADS && L.FAULT_LEADS.vague) || {};
    var pool = bucket[strategy] || bucket.hint || ["你而家揀"];
    return pool[Math.floor(Math.random() * pool.length)] || "你而家揀";
  }

  /** One ack + the current scene ask. Never a second question. */
  function reactToWrong(kind, goal, strategy, recent) {
    var mapped = kind === "nonsense" ? "nonsense" : kind === "off_topic" ? "off_topic" : "confuse";
    return composeFresh(mapped, strategy || "hint", goal, recent || []);
  }


  function recentOf(state) {
    return (state && state.recentBotReplies) || [];
  }

  function lineSeen(line, recent) {
    if (!line) return false;
    if ((recent || []).indexOf(line) >= 0) return true;
    var fn = global.__ahSpokenBlocked;
    if (typeof fn === "function") {
      try { if (fn(line)) return true; } catch (eSeen) {}
    }
    return false;
  }

  function pickAnti(pool, recent) {
    var list = (pool || []).filter(Boolean);
    if (!list.length) return "";
    recent = recent || [];
    var i, line, head, r, clash;
    for (i = 0; i < list.length; i++) {
      line = list[(recent.length + i) % list.length];
      if (lineSeen(line, recent)) continue;
      head = String(line).slice(0, 4);
      clash = false;
      for (r = Math.max(0, recent.length - 4); r < recent.length; r++) {
        if (String(recent[r]).slice(0, 4) === head) clash = true;
      }
      if (!clash) return line;
    }
    for (i = 0; i < list.length; i++) {
      line = list[(recent.length + i) % list.length];
      if (!lineSeen(line, recent)) return line;
    }
    return list[recent.length % list.length];
  }

  function questionCount(text) {
    return (String(text || "").match(/[？?]/g) || []).length;
  }

  function steerText(goal) {
    var steer = goalSteerPhrase(goal);
    return steer || L.FALLBACK_REPLY || "你話我知下一步。";
  }

  function joinAckSteer(ack, steer) {
    ack = String(ack || "").replace(/[。．.？?！!\s：:]+$/g, "").trim();
    steer = String(steer || "").trim();
    ack = ack.replace(/[？?]/g, "").trim();
    if (!ack) return steer;
    if (!steer) return ack + "。";
    if (steer.indexOf(ack) >= 0) return steer;
    if (SCOLD_RE.test(ack)) ack = "你而家揀";
    return joinSpoken(ack, steer);
  }

  // Spoken join: one plain sentence, no colon list marker.
  var sayCast = "alex";
  var greetText = "";
  var greetSteer = "";
  function castOf(input) {
    var st = (input && input.state) || {};
    var sid = st.storyId || (st.story && st.story.id) || "";
    if (sid === "morgan" || sid === "sam" || sid === "alex") return sid;
    var nid = String((input && input.node && input.node.id) || "");
    if (/^(m\d|ending_m|e[A-Z])/.test(nid)) return "morgan";
    if (/^(s\d|ending_s|s[A-Z])/.test(nid)) return "sam";
    return "alex";
  }
  var VOICE_ASK = {
    alex: ["你話我知", "你直接話我知", "你而家話我知"],
    morgan: ["你講俾我聽", "你講一句俾我聽", "你同我講"],
    sam: ["你答我", "你講俾我知", "你答我呀"]
  };
  function joinSpoken(ack, steer) {
    var core = steer.replace(/[。．！!？?\s]+$/g, "");
    var end = steer.slice(core.length) || "。";
    var voice = VOICE_ASK[sayCast] || VOICE_ASK.alex;
    var v = voice[Math.abs(core.length + ack.length) % voice.length];
    // drop the template tail (「…，你而家揀」) so the ask carries the next step
    var a = ack.replace(/[，,\s]*(?:你而家|你再|你)?(?:直接)?(?:揀|話我知|講|講一句|揀一樣|揀返|話我知呢步)(?:呢步|一樣|一次|呢步講)?$/g, "").trim();
    if (!a) a = ack;
    a = a.replace(/[，,\s]+$/g, "");
    if (/定/.test(core) && !/^你/.test(core)) {
      return a + "，" + v + "係" + core + end;
    }
    if (/^你/.test(core) && /[？?]$/.test(steer) && !/[，,]/.test(a)) {
      return a + "，" + v + "，" + core + end;
    }
    return a + "，" + core + end;
  }

  function ackPool(kind, strategy) {
    var faults = L.FAULT_LEADS || {};
    if (faults[kind]) {
      var faultBucket = faults[kind];
      var faultPool = faultBucket[strategy] || faultBucket.hint || [];
      if (faultPool.length) return faultPool;
    }
    var acks = L.ACKS || {};
    var bucket = acks[kind] || acks.generic || {};
    var pool = bucket[strategy] || bucket.hint || (acks.generic && acks.generic[strategy]) || [];
    if (!pool.length && acks.generic) pool = acks.generic.hint || [];
    return pool.filter(function (line) { return !SCOLD_RE.test(line); });
  }

  var FAULT_MARK = {
    empty: /未打字|空白|未寫/,
    emoji: /表情|貼咗/,
    kaomoji: /符號|顏文字/,
    punct: /標點|一串點/,
    laugh: /笑/,
    keyboard: /未睇明|睇唔清|對唔上/,
    vague: /太闊|太短|未講到|出咗聲/,
    half: /未講完|一半|半句/,
    mixed: /兩樣|又想|又講/,
    off_topic: /講開|另一樣|第二樣/,
    filler: /太短|出咗聲/,
    confuse: /太闊|未講到/,
    nonsense: /未睇明|睇唔清|對唔上|笑/,
    continue: /跟住|繼續|落去|下一步/,
    thanks: /多謝|唔該/,
    delegate: /你自己|交返|推返/,
    skip: /跳過|跳/,
    number: /數字|號碼/,
    tired: /攰|眼瞓|肚餓/
  };
  var FAULT_PREFIX = {
    empty: "你未打字",
    emoji: "你淨係貼咗表情",
    kaomoji: "你淨係打咗符號",
    punct: "你淨係打咗標點",
    laugh: "你笑完",
    keyboard: "我未睇明你打乜",
    vague: "你講得太闊",
    half: "你句嘢未講完",
    mixed: "你一句講咗兩樣",
    off_topic: "你講開第二樣",
    filler: "你呢句太短",
    confuse: "你講得太闊",
    nonsense: "我未睇明你打乜",
    continue: "你想跟住落去",
    thanks: "你講多謝",
    delegate: "你想交返俾我揀",
    skip: "你想跳過",
    number: "你淨係打咗個字母或者數字",
    tired: "你話攰"
  };

  function withFaultMark(kind, line) {
    var re = FAULT_MARK[kind];
    var prefix = FAULT_PREFIX[kind];
    if (!re || !prefix) return line;
    if (re.test(line || "")) return line;
    return prefix + "，" + line;
  }

  function specialLead(kind, cast, strategy, recent) {
    recent = recent || [];
    var pick = function (arr) {
      for (var i = 0; i < arr.length; i++) {
        var cand = arr[(recent.length + i) % arr.length];
        var full = joinAckSteer(cand, greetSteer);
        if (!recent.some(function (r) { return String(r) === full || String(r) === full + "。"; })) return cand;
      }
      return arr[recent.length % arr.length];
    };
    if (kind === "greet") {
      if (/靚|型|cute|handsome|pretty/i.test(greetText)) {
        return cast === "sam" ? "你讚我，多謝你呀" : "你讚我，多謝你";
      }
      if (cast === "morgan") return pick(["你好，Elise 喺度", "哈囉，Elise 喺度", "你好呀，我喺度"]);
      if (cast === "sam") return pick(["你好呀，我係 Sammi", "哈囉，我係 Sammi 呀", "你好呀，我喺度"]);
      return pick(["你好，我係 Vera", "哈囉，我係 Vera", "你好，我喺度", "你好呀，Vera 喺度"]);
    }
    if (kind === "identity") {
      if (cast === "morgan") return "我係 Elise";
      if (cast === "sam") return "我係 Sammi 呀";
      return "我係 Vera";
    }
    if (cast === "morgan") return "你想我幫你，我幫你講下一步";
    if (cast === "sam") return "想我幫你呀，得，我話你知下一步";
    return "你想我幫，我話你知下一步";
  }

  function composeFresh(kind, strategy, goal, recent) {
    recent = recent || [];
    var pool = ackPool(kind, strategy);
    var steer = steerText(goal);
    var i, ack, line;
    for (i = 0; i < pool.length; i++) {
      ack = pool[(recent.length + i) % pool.length];
      line = withFaultMark(kind, joinAckSteer(ack, steer));
      if (lineSeen(line, recent)) continue;
      if (questionCount(line) > 1) continue;
      if (line.replace(/\s/g, "").length < 8) continue;
      return line;
    }
    ack = pool.length ? pool[(recent.length + pool.length - 1) % pool.length] : "你而家先講呢步";
    if (SCOLD_RE.test(ack)) ack = "你而家先講呢步";
    line = withFaultMark(kind, joinAckSteer(ack, steer));
    if (!lineSeen(line, recent)) return line;
    return withFaultMark(kind, joinAckSteer("你而家先講呢步", steer));
  }

  function memoryAck(detail) {
    if (detail === "wait") return "你頭先似想停低";
    if (detail === "enter") return "你頭先提過入去";
    if (detail === "agree") return "你頭先似應承";
    if (detail === "challenge") return "你頭先頂真問過";
    if (detail === "flirt") return "你頭先想近啲";
    if (detail === "memory") return "頭先嗰句我聽到";
    if (detail === "off") return "你頭先講開第二樣";
    return "";
  }

  function isIdentityAsk(c) {
    return /^(?:你係邊個|你係邊個嚟|你係邊個呀|你叫咩名|你叫咩|你係咩人|你係乜嘢人|邊個嚟|whoareyou|who(?:'s|is)this)$/i.test(c);
  }
  function isHelpAsk(c) {
    return /^(?:幫我|幫我啦|幫我呀|幫下手|幫幫手|你可以幫我嗎|可唔可以幫我|幫唔幫我|help|helpme|canuhelp)$/i.test(c);
  }

  function phraseKind(text) {
    var compact = String(text || "").replace(/\s+/g, "").replace(/[。．.…？?！!，,]/g, "").toLowerCase();
    if (/^(?:然後呢?|之後呢?|跟住呢?|繼續呢|goon|andthen|接下來|跟住點)$/i.test(compact)) return "continue";
    if (/^(?:多謝|唔該晒|thankyou|thanks|thx|ty)(?:晒)?(?:你)?$/i.test(compact)) return "thanks";
    if (/^(?:你話事|你決定|你揀|由你|你幫我揀)(?:啦|喇|囉|呀|啊)?$/i.test(compact)) return "delegate";
    if (/^(?:跳過|skip|略過)$/i.test(compact)) return "skip";
    if (/^(?:\d{1,2}|[a-d])$/.test(compact)) return "number";
    if (/^(?:我好攰|好攰|攰|我攰|好眼瞓|眼瞓|肚餓|我肚餓)(?:呀|啊|喇|啦)?$/.test(compact)) return "tired";
    if (/^(?:嗯+|啊+|哦+|喔+|噢+|呃+|huh|eh|um+|hmm+)$/i.test(compact)) return "filler";
    if (isIdentityAsk(compact)) return "identity";
    if (isHelpAsk(compact)) return "help";
    return "";
  }

  function kindOf(id, text, nonsense, intent) {
    var phrased = phraseKind(text);
    if (phrased && id !== "mixed") return phrased;
    var stamped = intent && intent.fault;
    if (stamped) return stamped;
    var nonSpeech = faultOf(text);
    if (nonSpeech) return nonSpeech;
    if (nonsense) return "keyboard";
    if (id === "mixed") return "mixed";
    if (id === "off_topic") return "off_topic";
    if (id === "greet") return "greet";
    if (id === "flirt") return "flirt";
    if (id === "challenge") return "challenge";
    if (id === "refuse") return "refuse";
    if (id === "ask_want") return "ask";
    if (id === "agree") return "agree";
    if (id === "enter_door") return "enter";
    if (id === "wait") return "wait";
    if (id === "ask_memory") return "memory";
    if (id === "apologize") return "apologize";
    var compact = String(text || "").replace(/\s+/g, "").replace(/[。．.…？?！!]/g, "");
    if (/^(我想|或者我|或者|如果|可能|唔知點)$/.test(compact)) return "half";
    if (/^(?:然後呢?|之後呢?|跟住呢?|繼續呢|goon|andthen|whennext|接下來|跟住點)$/i.test(compact)) return "continue";
    if (/^(?:多謝|唔該晒|thankyou|thanks|thx|ty)(?:晒)?(?:你)?$/i.test(compact)) return "thanks";
    if (/^(?:你話事|你決定|你揀|由你|你幫我揀|你決定啦|你話事啦)(?:啦|喇|囉|呀|啊)?$/i.test(compact)) return "delegate";
    if (/^(?:跳過|skip|略過)$/i.test(compact)) return "skip";
    if (/^(?:\d{1,2}|[a-dA-D])$/.test(compact)) return "number";
    if (/^(?:我好攰|好攰|攰|攰呀|我攰|好眼瞓|眼瞓|肚餓|我肚餓|好肚餓)(?:呀|啊|喇|啦)?$/.test(compact)) return "tired";
    if (/^(?:嗯+|啊+|哦+|喔+|噢+|呃+|吓|huh|eh|um+|hmm+|hm|emm+)$/i.test(compact)) return "filler";
    if (/^(咩話|唔明|隨便啦?|都可以|都得|唔知|唔知呀|點知|係囉|係咩|真係)$/i.test(compact)) return "vague";
    if (isIdentityAsk(compact)) return "identity";
    if (isHelpAsk(compact)) return "help";
    if (id === "unclear") return compact.length <= 4 ? "vague" : "confuse";
    return "generic";
  }

  function getGoal(node) {
    return (node && node.sceneGoal) || null;
  }

  function isSuccess(id, goal) {
    return !!(goal && Array.isArray(goal.successIntents) && goal.successIntents.indexOf(id) >= 0);
  }

  function isOptional(id, goal) {
    return !!(goal && Array.isArray(goal.optionalIntents) && goal.optionalIntents.indexOf(id) >= 0);
  }

  function strategyFor(missCount, maxMisses, intentId) {
    if (missCount <= 1) return "hint";
    if (missCount === 2) return "pressure";
    if (missCount >= Math.max(3, maxMisses || 3)) return "callout";
    return "pressure";
  }

  function hasOwnAsk(goal) {
    if (!goal) return false;
    if (goal.ask && String(goal.ask).trim()) return true;
    var hints = goal.hints || {};
    for (var k in hints) {
      if (Object.prototype.hasOwnProperty.call(hints, k) && String(hints[k] || "").trim()) return true;
    }
    return false;
  }

  function doorPool(strategy) {
    if (strategy === "callout") return L.CALLOUT_REPLIES;
    if (strategy === "pressure") return L.PRESSURE_REPLIES;
    return L.HINT_REPLIES;
  }

  function poolFor(strategy, intentId, goal) {
    if (hasOwnAsk(goal)) {
      var steer = goalSteerPhrase(goal);
      var leads = ackPool("generic", strategy || "hint");
      var out = [];
      var i;
      for (i = 0; i < leads.length; i++) out.push(joinAckSteer(leads[i], steer));
      if (out.length) return out;
    }
    if (intentId === "agree" && !hasOwnAsk(goal)) return L.OPTIONAL_AGREE;
    return doorPool(strategy);
  }

  function thoughtFor(strategy) {
    if (strategy === "callout") return pickAnti(L.THOUGHTS_CALLOUT, []);
    if (strategy === "pressure") return pickAnti(L.THOUGHTS_PRESSURE, []);
    return pickAnti(L.THOUGHTS_HINT, []);
  }


  var INTENT_HINT_LABELS = {
    enter_door: "推門入去",
    wait: "停低等等",
    agree: "應承繼續",
    refuse: "唔入／離開",
    ask_want: "講清楚你想點",
    flirt: "再近啲",
    challenge: "頂真講",
    apologize: "認錯收斂",
    ask_memory: "提頭先嗰句",
    follow: "跟住入"
  };

  /** Thin clear hint from current sceneGoal (hints map, ask, or successIntents labels). */
  function goalSteerPhrase(goal) {
    if (!goal) return "";
    if (goal.ask && String(goal.ask).trim()) return String(goal.ask).trim();
    var hints = goal.hints || {};
    var parts = [];
    var seen = {};
    function pushLabel(lab) {
      lab = String(lab || "").trim();
      if (!lab || seen[lab]) return;
      seen[lab] = 1;
      parts.push(lab);
    }
    var successes = Array.isArray(goal.successIntents) ? goal.successIntents : [];
    for (var i = 0; i < successes.length; i++) {
      var id = successes[i];
      pushLabel(hints[id] || INTENT_HINT_LABELS[id] || "");
    }
    if (!parts.length) {
      for (var k in hints) {
        if (Object.prototype.hasOwnProperty.call(hints, k)) pushLabel(hints[k]);
      }
    }
    if (!parts.length) return "你話我知下一步。";
    if (parts.length === 1) return parts[0] + "。";
    if (parts.length === 2) return parts[0] + "，定" + parts[1] + "？";
    return parts[0] + "，定" + parts[1] + "，定" + parts[2] + "？";
  }

  function goalIsDoorish(goal) {
    var s = (goal && goal.successIntents) || [];
    // Corridor-style only when enter_door is a success (wait alone e.g. sam/s1 is mid-node)
    return s.indexOf("enter_door") >= 0;
  }

  var INTENT_STEER_TOKENS = {
    enter_door: ["推門", "入去", "入嚟", "開門", "進去", "推開"],
    wait: ["停低", "等等", "等陣", "企定"],
    agree: ["應承", "繼續", "配合"],
    refuse: ["唔入", "離開"],
    ask_want: ["講清楚", "你想點", "想點"],
    flirt: ["近", "站近", "靠近", "坐近"],
    challenge: ["頂真", "點解"],
    apologize: ["認錯", "道歉"],
    ask_memory: ["頭先", "記得", "之前"]
  };

  function replyHasGoalAction(reply, goal) {
    if (!reply || !goal) return false;
    var ask = goal.ask ? String(goal.ask).trim() : "";
    if (ask) {
      var askCore = ask.replace(/[？?。．!\s]+$/g, "");
      if (askCore && reply.indexOf(askCore) >= 0) return true;
    }
    // Door lexicon only counts on a door scene. 「停低」inside a corridor line
    // must not pretend a mid-node goal was answered.
    if (!goalIsDoorish(goal)) return false;
    return /推門|停低|入去|等等|開門/.test(reply);
  }

  function applyGoalSteer(reply, goal, strategy) {
    if (!goal) return reply;
    if (reply && replyHasGoalAction(reply, goal) && questionCount(reply) <= 1) return reply;
    var kind = "generic";
    if (strategy === "callout" || strategy === "pressure") kind = "generic";
    return composeFresh(kind, strategy || "hint", goal, []);
  }

  var HISTORY_SKIM_CAP = 50; // safety only — use full chat history available in state

  /** Skim full available dialogue transcript in state (user+bot), cap HISTORY_SKIM_CAP. Light reflect, not a second brain. */
  function skimRecentDetail(state, memory) {
    var lines = [];
    if (state && Array.isArray(state.chatUserLines)) {
      for (var u = 0; u < state.chatUserLines.length; u++) lines.push("U:" + state.chatUserLines[u]);
    }
    if (state && Array.isArray(state.chatBotLines)) {
      for (var b = 0; b < state.chatBotLines.length; b++) lines.push("B:" + state.chatBotLines[b]);
    }
    if (Array.isArray(memory)) {
      for (var i = 0; i < memory.length; i++) {
        var m = memory[i];
        if (typeof m === "string") lines.push(m);
        else if (m && m.text) lines.push(String(m.text));
        else if (m && m.line) lines.push(String(m.line));
      }
    }
    if (lines.length > HISTORY_SKIM_CAP) lines = lines.slice(-HISTORY_SKIM_CAP);
    // Player lines only. Bot steers mention 停低/推門 and must not echo as the player's intent.
    var userRows = [];
    for (var u = 0; u < lines.length; u++) {
      if (/^B:/.test(lines[u])) continue;
      userRows.push(lines[u]);
    }
    if (!userRows.length) return null;
    for (var r = userRows.length - 1; r >= 0; r--) {
      var row = userRows[r];
      if (/停低|等等|等陣|未準備|企定|猶豫/.test(row)) return "wait";
      if (/推門|開門|入去|入嚟|進去|推開/.test(row)) return "enter";
      if (/應承|答應|同意|繼續/.test(row)) return "agree";
      if (/頂真|點解|質疑/.test(row)) return "challenge";
      if (/企近|靠近|站近|坐近/.test(row)) return "flirt";
      if (/記得|頭先|之前|聽到未/.test(row)) return "memory";
      if (/天氣|食飯|幾點/.test(row)) return "off";
    }
    return null;
  }

  function reflectFromHistory(detail, goal, recent) {
    var steer = goalSteerPhrase(goal);
    var pref = memoryAck(detail);
    // Current ask wins. Door memory lines are only for a scene with no ask and no hints.
    if (hasOwnAsk(goal)) {
      if (!pref) return steer;
      return joinAckSteer(pref, steer);
    }
    var pool = L.MEM_NUDGE || [];
    if (!goalIsDoorish(goal)) {
      return (pref ? pref + "：" : "") + (steer || "你話我知下一步。");
    }
    var mem = pickAnti(pool, recent);
    if (mem && replyHasGoalAction(mem, goal)) return mem;
    return joinAckSteer(pref || "頭先嗰句我聽到", steer || "推門入去，定停低等等？");
  }

  var MIX_WORD = {
    enter_door: "入去",
    wait: "停低",
    agree: "應承",
    refuse: "走",
    flirt: "靠近",
    challenge: "頂真",
    ask_want: "問我",
    off_topic: "講開第二樣",
    apologize: "道歉",
    ask_memory: "提頭先",
    greet: "打招呼"
  };

  function mixedLead(pair, strategy, recent) {
    var a = MIX_WORD[pair[0]] || "一樣";
    var b = MIX_WORD[pair[1]] || "另一樣";
    var leads;
    if (pair[0] === "off_topic") {
      leads = [
        "你講開第二樣又想" + b + "，你而家揀",
        "你又講開又想" + b + "，你話我知",
        "第二樣同" + b + "一齊嚟，你而家講"
      ];
    } else if (pair[1] === "off_topic") {
      leads = [
        "你又想" + a + "又講開第二樣，你而家揀",
        "你想" + a + "又跳開，你話我知",
        a + "同第二樣一齊嚟，你而家講"
      ];
    } else {
      leads = [
        "你一句講咗兩樣，又想" + a + "又想" + b + "，你而家揀",
        "你又想" + a + "又想" + b + "，你話我知",
        "兩樣我都聽到，" + a + "同" + b + "，你而家講",
        "你同時想" + a + "同" + b + "，你而家揀一樣"
      ];
    }
    if (strategy === "pressure") {
      leads = leads.map(function (l) { return l.replace("你而家", "你仲要"); });
    } else if (strategy === "callout") {
      leads = leads.map(function (l) { return l.replace("你而家揀", "你而家直接揀").replace("你話我知", "你直接話我知"); });
    }
    return pickAnti(leads, recent) || leads[0];
  }

  function blockStackedDoor(reply, goal) {
    var steer = goalSteerPhrase(goal);
    if (!hasOwnAsk(goal)) return reply || steer;
    var ask = goal.ask ? String(goal.ask).trim() : "";
    var core = String(ask || steer).replace(/[？?。．!\s]+$/g, "");
    var leaked = ask.indexOf("推門") < 0 && /推門入去/.test(String(reply || ""));
    var missing = core && String(reply || "").indexOf(core) < 0;
    if (!leaked && !missing && reply && !SCOLD_RE.test(reply) && questionCount(reply) <= 1) return reply;
    return joinAckSteer("你而家揀", steer || ask || "你話我知下一步。");
  }

  function decide(input) {
    input = input || {};
    var intent = input.intent || {};
    var id = intent.id || "unclear";
    var goal = input.sceneGoal || getGoal(input.node);
    if (!goal) return null;

    var state = input.state || null;
    var recent = recentOf(state);
    var missCount = typeof input.missCount === "number"
      ? input.missCount
      : (state && state.guideMissCount) || 0;
    var maxMisses = goal.maxMisses || 3;
    var memory = input.memory || (state && state.chatMemory) || [];

    var userText = intent.text || input.text || input.userText || "";
    var mixed = (intent.mixed && intent.mixed.length >= 2) ? intent.mixed.slice() : detectMixed(userText);
    if (mixed.length >= 2) {
      id = "mixed";
      intent = {
        id: "mixed",
        text: userText,
        score: intent.score,
        fault: "mixed",
        mixed: mixed
      };
    }

    if (isSuccess(id, goal)) {
      return {
        strategy: "close",
        reply: null,
        advance: true,
        showChoices: false,
        thought: null,
        missCount: 0,
        resetMisses: true,
        intentId: id,
        fault: ""
      };
    }

    var nextMiss = missCount + 1;
    var strategy = strategyFor(nextMiss, maxMisses, id);

    var nonsense = !!faultOf(userText);
    if (nonsense && id !== "enter_door" && id !== "wait" && id !== "refuse" && id !== "ask_want" && id !== "agree" && id !== "mixed") {
      id = "unclear";
    }

    var kind = kindOf(id, userText, nonsense, intent);
    sayCast = castOf(input);
    greetText = String(userText || "");
    greetSteer = steerText(goal);
    var reply = composeFresh(kind, strategy, goal, recent);
    if (kind === "mixed" && mixed.length >= 2) {
      reply = withFaultMark("mixed", joinAckSteer(mixedLead(mixed, strategy, recent), steerText(goal)));
    } else if (kind === "greet" || kind === "identity" || kind === "help") {
      reply = joinAckSteer(specialLead(kind, sayCast, strategy, recent), steerText(goal));
    } else {
      reply = withFaultMark(kind, reply);
    }

    // Light memory: one clause, same single ask. Skip if that line was just said.
    try {
      var detail = skimRecentDetail(state, memory);
      var canReflect = detail && nextMiss <= 2 &&
        (kind === "filler" || kind === "confuse" || kind === "memory" || kind === "ask" || kind === "generic");
      if (canReflect) {
        var mAck = memoryAck(detail);
        var mLine = joinAckSteer(mAck, steerText(goal));
        if (mAck && mLine && !lineSeen(mLine, recent) && questionCount(mLine) <= 1) reply = mLine;
      }
    } catch (e) {}

    if (/(有什麼可以幫|很樂意為你|AI助手|語言模型|請重試|我唔明白你|請輸入正確)/i.test(reply || "") ||
        (/客服/.test(reply || "") && !/唔做客服/.test(reply || ""))) {
      var csSteer = goalSteerPhrase(goal);
      reply = joinAckSteer("我唔做客服", csSteer || L.CS_BLOCK_REPLY || "你話我知下一步。");
    }

    reply = blockStackedDoor(reply, goal);
    if (SCOLD_RE.test(reply || "")) reply = blockStackedDoor("", goal);

    // CHAT-FIRST: typing advances the scene. Never unhide gold choice buttons.
    var showChoices = false;

    var thought = null;
    if (id === "ask_want" || nextMiss === 1) {
      thought = thoughtFor("hint");
    } else if (nextMiss >= 2) {
      thought = thoughtFor(strategy);
    }

    return {
      strategy: strategy,
      reply: reply || goalSteerPhrase(goal) || L.FALLBACK_REPLY || "你話我知下一步。",
      advance: false,
      showChoices: showChoices,
      thought: thought,
      missCount: nextMiss,
      resetMisses: false,
      intentId: id,
      fault: kind
    };
  }

  function applyMissToState(state, decision) {
    if (!state || !decision) return;
    if (decision.resetMisses) {
      state.guideMissCount = 0;
      state.offTopicStreak = 0;
    } else if (typeof decision.missCount === "number") {
      state.guideMissCount = decision.missCount;
      if (decision.intentId === "off_topic") {
        state.offTopicStreak = (state.offTopicStreak || 0) + 1;
      }
    }
  }

  var api = {
    decide: decide,
    looksNonsense: looksNonsense,
    faultOf: faultOf,
    detectMixed: detectMixed,
    detectFamilies: detectFamilies,
    hasWrongAck: hasWrongAck,
    reactToWrong: reactToWrong,
    getGoal: getGoal,
    isSuccess: isSuccess,
    isOptional: isOptional,
    applyMissToState: applyMissToState,
    goalSteerPhrase: goalSteerPhrase,
    version: "plain-step-20261205"
  };

  global.GuidePolicy = api;
})(typeof window !== "undefined" ? window : globalThis);
