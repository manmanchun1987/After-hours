/**
 * IntentEngine (fakeai4) — soft Cantonese intent → sceneGoal (not exact keys).
 * Pattern data lives in intent-patterns.js (Lane A); this file is the thinner core.
 * Reply pools are materials only; selection is driven by intent + scene + Vera tone.
 * Requires IntentPatterns loaded first. Soft-pass intentsoft1 semantics preserved.
 */
(function (global) {
  "use strict";

  var P = global.IntentPatterns || global.INTENT_PATTERNS;
  if (!P) {
    throw new Error("IntentEngine: IntentPatterns must load before intent-engine.js");
  }
  var INTENTS = P.INTENTS;
  var PATTERNS = P.PATTERNS;
  var SOFT_LEXICON = P.SOFT_LEXICON;
  var KEY_SYNONYMS = P.KEY_SYNONYMS;
  var ACCEPTANCE_SOFT = P.ACCEPTANCE_SOFT;

  var PLAIN_NEXT = "你話我知你而家做邊樣。";

  var ASK_WANT_REPLIES = {
    cold: [
      "你問我想點，" + PLAIN_NEXT,
      "你想我話你知，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    wary: [
      "你問緊下一步，" + PLAIN_NEXT,
      "你想我教，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    warmer: [
      "你問我點，我聽住，" + PLAIN_NEXT,
      "你想我講，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    sharp: [
      "你問完，" + PLAIN_NEXT,
      "你想我話你知，" + PLAIN_NEXT,
      PLAIN_NEXT
    ]
  };

  var OFF_TOPIC_REPLIES = {
    cold: [
      "你講開第二樣，" + PLAIN_NEXT,
      "你跳咗去另一樣，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    wary: [
      "你仲係講開第二樣，" + PLAIN_NEXT,
      "另一樣我聽到，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    warmer: [
      "你講開咗，我聽到，" + PLAIN_NEXT,
      "第二樣先放低，" + PLAIN_NEXT,
      PLAIN_NEXT
    ],
    sharp: [
      "你講開第二樣，" + PLAIN_NEXT,
      "你而家返嚟呢步，" + PLAIN_NEXT,
      PLAIN_NEXT
    ]
  };

  var ASK_WANT_THOUGHTS = [
    "佢問我想點，等佢自己講。",
    "佢問緊下一步。",
    "等佢話我知做邊樣。",
    "佢問完，等佢揀。"
  ];

  function norm(text) {
    return String(text || "")
      .replace(/\s+/g, "")
      .replace(/[？?！!。．\.，,、~～…]/g, "")
      .toLowerCase();
  }

  function toneOf(ctx) {
    var t = (ctx && (ctx.tone || (ctx.state && ctx.state.chatTone))) || "cold";
    if (t === "warm") t = "warmer";
    if (!ASK_WANT_REPLIES[t]) t = "cold";
    return t;
  }

  function isCorridor(node) {
    if (!node) return false;
    if (node.freeChat && (node.id === "n0" || /走廊/.test(String(node.label || "")))) return true;
    if (node.freeChat && Array.isArray(node.choices)) {
      var labs = node.choices.map(function (c) { return String(c.label || ""); }).join(" ");
      if (/推門|停/.test(labs)) return true;
    }
    return !!node.freeChat && node.id === "n0";
  }

  function scorePatterns(text, list) {
    var n = norm(text);
    var raw = String(text || "");
    var score = 0;
    var hits = [];
    for (var i = 0; i < list.length; i++) {
      var re = list[i];
      if (re.test(raw) || re.test(n)) {
        score += 1;
        hits.push(String(re));
      }
    }
    return { score: score, hits: hits };
  }

  /**
   * Near-ordered match for short tokens only.
   * One inserted char is OK (食咗飯 ≈ 食飯). Long gaps are not a match.
   */
  function nearOrdered(hay, token, maxGap) {
    if (!token || !hay || hay.length < token.length) return false;
    var start, i, c, last, gap;
    for (start = 0; start < hay.length; start++) {
      if (hay.charAt(start) !== token.charAt(0)) continue;
      i = 1;
      last = start;
      for (c = start + 1; c < hay.length && i < token.length; c++) {
        if (hay.charAt(c) !== token.charAt(i)) continue;
        gap = c - last - 1;
        if (gap > maxGap) break;
        last = c;
        i++;
      }
      if (i === token.length) return true;
    }
    return false;
  }

  /** Light typo: substring, one inserted particle, one skip, or one transposition. */
  function fuzzyIncludes(hay, token) {
    if (!token || token.length < 1) return false;
    if (hay.indexOf(token) >= 0) return true;
    if ((token.length === 2 || token.length === 3) && nearOrdered(hay, token, 1)) return true;
    if (token.length < 3) return false;
    // skip one char in token
    for (var s = 0; s < token.length; s++) {
      var t2 = token.slice(0, s) + token.slice(s + 1);
      if (t2.length >= 2 && hay.indexOf(t2) >= 0) return true;
    }
    // adjacent transposition
    for (var j = 0; j < token.length - 1; j++) {
      var arr = token.split("");
      var tmp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = tmp;
      if (hay.indexOf(arr.join("")) >= 0) return true;
    }
    return false;
  }

  function scoreSoftLexicon(text, id) {
    var tokens = SOFT_LEXICON[id] || [];
    var n = norm(text);
    var score = 0;
    var hits = [];
    for (var i = 0; i < tokens.length; i++) {
      var tok = norm(tokens[i]);
      if (!tok) continue;
      var hitTok = false;
      if (tok.length === 1) {
        // Single chars only count as the whole utterance (+ particle), never inside 你好 / 唔得 / 記得.
        if (n.length <= 3 && n.charAt(0) === tok && /^[呀啊啦喇咯嘅噶嘛呢]?$/.test(n.slice(1))) hitTok = true;
      } else if (fuzzyIncludes(n, tok)) {
        hitTok = true;
      }
      if (hitTok) {
        var w = tok.length >= 3 ? 1.25 : 1;
        score += w;
        hits.push(tok);
      }
    }
    return { score: score, hits: hits };
  }


  function looksNonsense(text) {
    if (global.GuidePolicy && typeof global.GuidePolicy.looksNonsense === "function") {
      return global.GuidePolicy.looksNonsense(text);
    }
    var raw = String(text || "").trim();
    if (!raw) return true;
    var compact = raw.replace(/\s+/g, "");
    if (compact.length <= 1) {
      if (/^[推開入進停等門走好係得睇]$/.test(compact)) return false;
      return true;
    }
    if (/^(哈|呵|嘻|嘿|哼|哇|lol|haha|ha)+$/i.test(compact)) return true;
    if (/^(.)\1{3,}$/.test(compact)) return true;
    if (/^[asdfjkl;]+$/i.test(compact)) return true;
    if (/^[a-z0-9]{3,24}$/i.test(compact) && !/door|wait|enter|push|stop|open|ok|hi|yes|no|go/i.test(compact)) return true;
    return false;
  }

  function resolveAdvance(ctx) {
    var goal = ctx && ctx.node && ctx.node.sceneGoal;
    var success = (goal && goal.successIntents) || [];
    if (success.indexOf("enter_door") >= 0 && success.indexOf("agree") < 0) return "enter_door";
    if (success.indexOf("agree") >= 0 && success.indexOf("enter_door") < 0) return "agree";
    if (success.indexOf("enter_door") >= 0) return "enter_door";
    if (success.indexOf("agree") >= 0) return "agree";
    if (success.indexOf("follow") >= 0) return "follow";
    if (success.indexOf("wait") >= 0) return "wait";
    return "enter_door";
  }

  function packResult(id, score, raw, scores, hits) {
    return {
      id: id,
      score: score,
      scores: scores || {},
      hits: hits || [id],
      intents: INTENTS.slice(),
      text: raw
    };
  }

  var YES_SIDE = /(?:^|[^唔好])好(?![攰耐彩似滯悶驚])|應承|答應|同意|繼續|\b(?:ok|okay|yes|yeah|yep|sure|fine)\b/i;
  var WAIT_SIDE = /等等|等陣|等吓|等一等|等我|停低|未準備|未敢|未諗好|唔好咁快|\bwait\b|hold\s*on|\bstop\b/i;
  var ENTER_SIDE = /推門|開門|入去|入嚟|進去|想入|\bgo\s*in\b|\benter\b/i;
  var LEAVE_SIDE = /唔入|想走|要走|走先|離開|唔要|算啦|\bno\b/i;

  /** Yes + but + wait/leave, or enter + but + wait. Two wants, so mixed. */
  function contrastFamilies(text) {
    var t = String(text || "");
    if (!/但|不過|然而|\bbut\b|\btho(?:ugh)?\b/i.test(t)) return [];
    var yes = YES_SIDE.test(t.replace(/好攰|好耐|好彩|好似/g, ""));
    var wait = WAIT_SIDE.test(t);
    var enter = ENTER_SIDE.test(t) && !/唔入|未入/.test(t);
    var leave = LEAVE_SIDE.test(t);
    if (yes && wait) return ["agree", "wait"];
    if (yes && leave) return ["agree", "refuse"];
    if (enter && wait) return ["enter_door", "wait"];
    return [];
  }

  /** 「入唔入好」「入定唔入」「推唔推門」「應唔應承」: the player is asking, not choosing. */
  function hesitationFamilies(text) {
    var t = String(text || "").replace(/\s+/g, "");
    if (/入唔入|推唔推|開唔開|進不進|入定唔入|入定係唔入|去定唔去|應唔應承|答唔答應|繼續定唔繼續/.test(t)) {
      if (/應唔應承|答唔答應|繼續定唔繼續/.test(t)) return ["agree", "refuse"];
      return ["enter_door", "refuse"];
    }
    if (/等唔等|停唔停|等定唔等/.test(t)) return ["wait", "agree"];
    return [];
  }

  function isPlayerVague(text) {
    var t = String(text || "").replace(/\s+/g, "").replace(/[？?！!。．.…~～]/g, "");
    if (/^(?:你話事|你決定|你揀|由你|你話事啦|你決定啦|你幫我揀|你話我知你想點都得|唔知呀|點知|唔知點算|是但啦?|求其啦?|idk|dunno)(?:啦|喇|囉|呀|啊)?$/i.test(t)) return true;
    return /^(嗯|嗯嗯|啊|哦|喔|噢|呃|吓|咩話|唔明|huh|eh|um|hmm|隨便啦?|都可以|都得|唔知|唔知點|咩呀|看下|睇下|係囉|係咩|真係|得得得?)$/i.test(t) && !/^(得得得)$/.test(t);
  }

  function isPlayerHalf(text) {
    var t = String(text || "").trim();
    if (!t || t.length > 18) return false;
    return /^(我想|或者我|或者|如果|可能|唔知點|看下先|睇下先|等等我|呃我想|我想講|我覺得|um+)[。．.…？?！!]*$/i.test(t);
  }

  function classify(text, ctx) {
    ctx = ctx || {};
    var raw = String(text || "").trim();
    var nrm = norm(raw);
    var scores = {};
    var best = "unclear";
    var bestScore = 0;
    var detail = {};

    var original = raw;
    if (P.foldHomophone) raw = P.foldHomophone(raw);

    // Non-speech stays unclear, tagged so the guide can name it without scolding.
    var earlyFault = "";
    if (global.GuidePolicy && typeof global.GuidePolicy.faultOf === "function") {
      earlyFault = global.GuidePolicy.faultOf(original) || "";
    } else if (looksNonsense(original)) {
      earlyFault = "keyboard";
    }
    if (earlyFault) {
      var faultRow = packResult("unclear", 0.1, original, { unclear: 0.1 }, [earlyFault]);
      faultRow.fault = earlyFault;
      return faultRow;
    }

    // 「唔想繼續」「唔好應承」 is a no, not a yes.
    if (/(?:唔想|唔好|唔會|唔使|唔願|不想|不要)\s*(?:繼續|應承|答應|同意)|\b(?:don'?t|do not|won'?t|not)\s+(?:want\s+to\s+)?(?:continue|agree)\b/i.test(raw)
        && !/但|不過|but/i.test(raw)) {
      return packResult("refuse", 1.6, original, { refuse: 1.6 }, ["negated_agree"]);
    }

    var families = [];
    if (global.GuidePolicy && typeof global.GuidePolicy.detectFamilies === "function") {
      families = global.GuidePolicy.detectFamilies(raw) || [];
    }
    // 「ok but wait」「好，但我未準備好」: yes on one side, wait on the other → mixed.
    var contrastMixed = contrastFamilies(raw);
    if (contrastMixed.length >= 2) families = contrastMixed;
    if (families.length < 2) {
      var hes = hesitationFamilies(raw);
      if (hes.length >= 2) families = hes;
    }
    if (families.length >= 2) {
      var mixedRow = packResult("mixed", 1.4, original, {}, families);
      mixedRow.fault = "mixed";
      mixedRow.mixed = families.slice();
      return mixedRow;
    }
    if (!families.length && isPlayerVague(raw)) {
      var vagueRow = packResult("unclear", 0.2, original, { unclear: 0.2 }, ["vague"]);
      vagueRow.fault = "vague";
      return vagueRow;
    }
    if (!families.length && isPlayerHalf(raw)) {
      var halfRow = packResult("unclear", 0.2, original, { unclear: 0.2 }, ["half"]);
      halfRow.fault = "half";
      return halfRow;
    }

    // Exact colloquial / mixed lines win before the loose pattern soup.
    var shortId = P.matchShort ? P.matchShort(raw) : null;
    if (shortId === "advance") shortId = resolveAdvance(ctx);
    if (shortId) {
      var shortScores = {};
      shortScores[shortId] = 2;
      return packResult(shortId, 2, raw, shortScores, [shortId]);
    }

    // 「好攰」「好耐」 contains 好呀 once particles drop; tired / long-time is not a yes.
    var scoreText = raw.replace(/好(?=攰|耐)/g, "幾");
    Object.keys(PATTERNS).forEach(function (id) {
      var r = scorePatterns(scoreText, PATTERNS[id]);
      var soft = scoreSoftLexicon(scoreText, id);
      var combined = r.score + soft.score;
      scores[id] = combined;
      detail[id] = (r.hits || []).concat(soft.hits || []);
      if (combined > bestScore) {
        bestScore = combined;
        best = id;
      }
    });

    // Rhetorical 入唔入 / 入唔入得 → enter_door, not refuse
    if (/入唔入|進不進|入唔入得|入唔入得去/.test(raw) || /入唔入|進不進/.test(nrm)) {
      scores.enter_door = (scores.enter_door || 0) + 2;
      scores.refuse = Math.max(0, (scores.refuse || 0) - 1.5);
      if (scores.enter_door > bestScore) {
        best = "enter_door";
        bestScore = scores.enter_door;
      }
    }

    // Corridor bias: door/wait beat soft off_topic; enter beats weak refuse
    if (isCorridor(ctx.node)) {
      if (scores.enter_door > 0 && scores.enter_door >= (scores.off_topic || 0) * 0.5) {
        if (scores.enter_door >= (scores.refuse || 0) || scores.enter_door >= 0.7) {
          best = "enter_door";
          bestScore = scores.enter_door;
        }
      }
      if (best !== "enter_door" && scores.wait > 0 && scores.wait >= (scores.off_topic || 0) * 0.5) {
        best = "wait";
        bestScore = scores.wait;
      }
      if (scores.ask_want > 0 && best === "off_topic" && (scores.off_topic || 0) <= scores.ask_want) {
        best = "ask_want";
        bestScore = scores.ask_want;
      }
    }

    // Node key soft-match boost (synonym / includes / ordered — never sole exact ==)
    if (ctx.node && Array.isArray(ctx.node.intents) && bestScore < 0.7) {
      var t = nrm;
      for (var i = 0; i < ctx.node.intents.length; i++) {
        var keys = ctx.node.intents[i].keys || [];
        for (var k = 0; k < keys.length; k++) {
          var key = norm(keys[k]);
          if (!key) continue;
          var hit = fuzzyIncludes(t, key) || fuzzyIncludes(key, t);
          if (!hit) continue;
          if (/推|開|入|進|行入|門/.test(key) || /推|開|入|進/.test(t)) {
            best = "enter_door";
            bestScore = Math.max(bestScore, 0.6);
          } else if (/停|猶豫|等|企|站|準備/.test(key) || /停|等|準備/.test(t)) {
            best = "wait";
            bestScore = Math.max(bestScore, 0.6);
          } else if (/唔入|走|閃|關|鎖/.test(key)) {
            best = "refuse";
            bestScore = Math.max(bestScore, 0.5);
          }
        }
      }
    }

    // Partial multi-token: enter if text has enter-ish bigrams without full pattern
    if (bestScore < 0.5) {
      if (/(行|走|踏).{0,2}(入|進)/.test(raw) || /(入|進).{0,4}(房|辦公室|屋|去|嚟|來|门|門)/.test(raw)) {
        best = "enter_door";
        bestScore = 0.8;
        scores.enter_door = Math.max(scores.enter_door || 0, 0.8);
      } else if (/未.{0,2}(準備|敢|好|得)/.test(raw) || /(等|停|猶豫)/.test(raw)) {
        if (!/入|推門|開門/.test(nrm)) {
          best = "wait";
          bestScore = 0.75;
          scores.wait = Math.max(scores.wait || 0, 0.75);
        }
      }
    }

    // Work / spoken-answer keys on this beat only. A fitting line such as
    // 「第三頁數據」or「可以」can advance. Does not retarget door, wait, or refuse
    // hits that already scored, and 「唔可以」stays a refusal.
    if (ctx.node && Array.isArray(ctx.node.intents) && (best === "unclear" || best === "wait" || best === "off_topic" || bestScore < 0.7)) {
      var refusedCan = /唔可以|不可以/.test(raw);
      var contentAgree = false;
      var contentRefuse = false;
      for (var ci = 0; ci < ctx.node.intents.length; ci++) {
        var cIntent = ctx.node.intents[ci];
        var cBucket = cIntent && cIntent.bucket;
        var cKeys = (cIntent && cIntent.keys) || [];
        for (var ck = 0; ck < cKeys.length; ck++) {
          var cKey = norm(cKeys[ck]);
          if (!cKey) continue;
          if (cKey === "唔可以" && refusedCan) contentRefuse = true;
          if (cKey === "可以" && !refusedCan && (raw.indexOf("可以") >= 0 || nrm.indexOf("可以") >= 0)) {
            contentAgree = true;
          }
          if ((cBucket === "work" || cBucket === "admit") && cKey.length >= 2 && cKey !== "可以" && cKey !== "唔可以") {
            if (nrm.indexOf(cKey) >= 0 || raw.indexOf(cKeys[ck]) >= 0) contentAgree = true;
          }
          if (cBucket === "leave" && cKey.length >= 2 && (nrm.indexOf(cKey) >= 0 || raw.indexOf(cKeys[ck]) >= 0)) {
            // n0 stores the door choice under bucket "leave"; 入去 / 推門 there is enter, not refuse.
            if (!/^(?:推門|推开门|推開門|開門|开门|入去|入嚟|進去|进去|推入|入門|入门)$/.test(cKey)) contentRefuse = true;
          }
        }
      }
      // 「對等」contains 等 and would otherwise look like wait. A full answer-key
      // on this beat wins unless the player actually said 等等 / 停低.
      var explicitWait = /等等|等陣|等吓|停低|停一停|未準備/.test(raw);
      if (contentRefuse && !contentAgree && bestScore < 0.7) {
        best = "refuse";
        bestScore = Math.max(bestScore, 0.75);
        scores.refuse = Math.max(scores.refuse || 0, 0.75);
      } else if (contentAgree && !explicitWait && (best === "unclear" || best === "off_topic" || best === "wait" || bestScore < 0.45)) {
        best = "agree";
        bestScore = Math.max(bestScore, 0.75);
        scores.agree = Math.max(scores.agree || 0, 0.75);
      } else if (contentRefuse && bestScore < 0.7 && best !== "agree") {
        best = "refuse";
        bestScore = Math.max(bestScore, 0.75);
        scores.refuse = Math.max(scores.refuse || 0, 0.75);
      }
    }

    if (bestScore <= 0) best = "unclear";

    // Greeting / weather / leftover unclear loses to a real scene action when both hit.
    var actionBeatsSoft = ["enter_door", "wait", "refuse", "agree", "ask_want", "flirt", "challenge", "apologize", "ask_memory"];
    if (best === "greet" || best === "off_topic" || best === "unclear") {
      for (var ai = 0; ai < actionBeatsSoft.length; ai++) {
        var scA = scores[actionBeatsSoft[ai]] || 0;
        if (scA >= 1 && scA >= bestScore) {
          best = actionBeatsSoft[ai];
          bestScore = scA;
          break;
        }
      }
    }
    if (/(做咩|做乜|搞咩|點算|what'?s up|so what)/i.test(raw) && (scores.ask_want || 0) >= 1) {
      if ((scores.ask_want || 0) >= (scores.enter_door || 0) && (scores.ask_want || 0) >= (scores.wait || 0)) {
        best = "ask_want";
        bestScore = scores.ask_want;
      }
    }
    if (/(你敢|頂真|點解要|憑乜|怕咩)/.test(raw) && (scores.challenge || 0) >= 1) {
      best = "challenge";
      bestScore = Math.max(bestScore, scores.challenge || 0);
    }

    // Nonsense / empty meaning stays unclear (clear spoken steer via GuidePolicy)
    if (looksNonsense(raw)) {
      best = "unclear";
      bestScore = Math.min(bestScore, 0.1);
    }

    // Default residual chatter on corridor → off_topic (in-character block path).
    // Real fillers stay unclear so Guide can ask for one next step without calling them 離題.
    if (best === "unclear" && isCorridor(ctx.node) && raw.length >= 2) {
      if (!looksNonsense(raw) && !/^[嗯啊呃哦喔噢吓]+$/.test(raw) && !/^(huh|eh|um|hmm)$/i.test(raw)) {
        best = "off_topic";
        bestScore = 0.25;
      }
    }

    return {
      id: best,
      score: bestScore,
      scores: scores,
      hits: detail[best] || [],
      intents: INTENTS.slice(),
      text: raw
    };
  }

  function familyOfNodeIntent(intent) {
    var keys = ((intent && intent.keys) || []).join(" ");
    if (/推門|開門|入去|入嚟|推入|入門|進去|進入|行入/.test(keys)) return "enter_door";
    if (/猶豫|停|等等|企|站住|再推|未準備/.test(keys)) return "wait";
    if (/鎖門|關門|唔入|走先|閃/.test(keys)) return "refuse";
    if (intent && intent.bucket === "heat") return "flirt";
    if (intent && intent.bucket === "leave" && /走|返|夠/.test(keys)) return "refuse";
    if (intent && intent.bucket === "tired") return "wait";
    if (intent && intent.bucket === "leave") return "enter_door";
    return null;
  }

  function forceMapByIntentId(id, node) {
    if (!node || !Array.isArray(node.intents)) return null;
    for (var i = 0; i < node.intents.length; i++) {
      if (familyOfNodeIntent(node.intents[i]) === id) return node.intents[i];
    }
    if (id === "enter_door") return node.intents[0] || null;
    if (id === "wait") {
      for (var w = 0; w < node.intents.length; w++) {
        if (node.intents[w].tension || node.intents[w].bucket === "tired") return node.intents[w];
      }
      return node.intents[1] || node.intents[0] || null;
    }
    if (id === "refuse") {
      for (var r = 0; r < node.intents.length; r++) {
        if (familyOfNodeIntent(node.intents[r]) === "refuse") return node.intents[r];
      }
    }
    return null;
  }

  function mapToNodeIntent(classified, node) {
    if (!classified || !node || !Array.isArray(node.intents)) return null;
    var id = classified.id;
    if (id === "ask_want" || id === "off_topic" || id === "unclear" || id === "ask_memory") {
      return null; // handled by reply / unlock path, not advance
    }
    var syn = KEY_SYNONYMS[id] || [];
    var t = norm(classified.text || "");

    // 1) family match (intent id ↔ node intent family) — primary path, not label ==
    for (var i = 0; i < node.intents.length; i++) {
      var fam = familyOfNodeIntent(node.intents[i]);
      if (fam && fam === id) return node.intents[i];
    }
    // 2) synonym soft includes / fuzzy against keys (boost only)
    for (var j = 0; j < node.intents.length; j++) {
      var keys = node.intents[j].keys || [];
      for (var k = 0; k < keys.length; k++) {
        var key = norm(keys[k]);
        if (!key) continue;
        if (fuzzyIncludes(t, key) || t.indexOf(key) >= 0) return node.intents[j];
        for (var s = 0; s < syn.length; s++) {
          var sn = norm(syn[s]);
          if (sn && fuzzyIncludes(key, sn) && fuzzyIncludes(t, sn)) {
            return node.intents[j];
          }
        }
      }
    }
    // 3) sceneGoal success → force map by intent id (never require exact choice label)
    if (node.sceneGoal && global.GuidePolicy && typeof global.GuidePolicy.isSuccess === "function") {
      if (global.GuidePolicy.isSuccess(id, node.sceneGoal)) {
        var forced = forceMapByIntentId(id, node);
        if (forced) return forced;
      }
    } else {
      var softForce = forceMapByIntentId(id, node);
      if (softForce && (id === "enter_door" || id === "wait" || id === "refuse")) return softForce;
    }
    // 4) agree → first / heat intent (guided yes)
    if (id === "agree") {
      for (var a = 0; a < node.intents.length; a++) {
        if (node.intents[a].bucket === "heat" || node.intents[a].heat) return node.intents[a];
      }
      return node.intents[0] || null;
    }
    return null;
  }

  function pickFrom(pool, recent, minLen) {
    minLen = minLen || 10;
    var all = (pool || []).filter(Boolean);
    var list = all.filter(function (l) {
      return String(l).replace(/\s/g, "").length >= minLen;
    });
    if (!list.length) list = all;
    if (!list.length) return "";
    recent = recent || [];
    var i, line, head, r, clash;
    for (i = 0; i < list.length; i++) {
      line = list[(recent.length + i) % list.length];
      if (recent.indexOf(line) >= 0) continue;
      head = String(line).slice(0, 6);
      clash = false;
      for (r = Math.max(0, recent.length - 4); r < recent.length; r++) {
        if (String(recent[r]).slice(0, 6) === head) clash = true;
      }
      if (!clash) return line;
    }
    for (i = 0; i < list.length; i++) {
      line = list[(recent.length + i) % list.length];
      if (recent.indexOf(line) < 0) return line;
    }
    return list[recent.length % list.length];
  }

  function guideDecision(classified, ctx) {
    var node = ctx && ctx.node;
    var goal = node && node.sceneGoal;
    if (!goal || !global.GuidePolicy || typeof global.GuidePolicy.decide !== "function") return null;
    var ask = goal.ask && String(goal.ask).trim();
    var hints = goal.hints || {};
    var hinted = false;
    var hk;
    for (hk in hints) {
      if (Object.prototype.hasOwnProperty.call(hints, hk) && String(hints[hk] || "").trim()) hinted = true;
    }
    if (!ask && !hinted) return null;
    return global.GuidePolicy.decide({
      intent: classified,
      text: classified && classified.text,
      sceneGoal: goal,
      node: node,
      state: ctx.state,
      missCount: (ctx.state && ctx.state.guideMissCount) || 0
    });
  }

  function pickReply(classified, ctx) {
    ctx = ctx || {};
    var guided = guideDecision(classified, ctx);
    if (guided) {
      if (guided.advance) return null;
      if (guided.reply) return guided.reply;
    }
    var tone = toneOf(ctx);
    var recent = (ctx.state && ctx.state.recentBotReplies) || [];
    var streak = (ctx.state && ctx.state.offTopicStreak) || 0;
    var id = classified && classified.id;

    if (id === "ask_want") {
      return pickFrom(ASK_WANT_REPLIES[tone] || ASK_WANT_REPLIES.cold, recent);
    }
    if (id === "off_topic") {
      var otTone = tone;
      if (streak >= 4) otTone = "sharp";
      else if (streak >= 2 && tone !== "sharp") otTone = tone === "warmer" ? "cold" : "sharp";
      return pickFrom(OFF_TOPIC_REPLIES[otTone] || OFF_TOPIC_REPLIES.cold, recent);
    }
    if (id === "apologize") {
      return pickFrom([
        "道歉我收下，" + PLAIN_NEXT,
        "對唔住我聽到，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    if (id === "challenge") {
      return pickFrom([
        "頂嘴我收到，" + PLAIN_NEXT,
        "你挑戰我，我聽到，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    if (id === "flirt") {
      return pickFrom([
        "想近我聽到，" + PLAIN_NEXT,
        "心急我知，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    if (id === "greet") {
      return pickFrom([
        "你好，人到就講，" + PLAIN_NEXT,
        "見到你，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    if (id === "refuse") {
      return pickFrom([
        "你想走我聽到，" + PLAIN_NEXT,
        "唔得我收到，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    if (id === "ask_memory") {
      return null; // let app pickReply / memory chips handle
    }
    if (id === "unclear") {
      var filler = /^(嗯|啊|哦|噢|呃|吓|咩話|唔明|huh|eh|um|hmm)[？?！!。.…]*$/i.test(String(classified.text || "").trim());
      if (filler) {
        return pickFrom([
          "你呢句太短，" + PLAIN_NEXT,
          "你淨係出咗聲，" + PLAIN_NEXT,
          PLAIN_NEXT
        ], recent);
      }
      return pickFrom([
        "我未睇明你打乜，" + PLAIN_NEXT,
        "你講得太闊，" + PLAIN_NEXT,
        PLAIN_NEXT
      ], recent);
    }
    return null;
  }

  function askWantThought() {
    return ASK_WANT_THOUGHTS[Math.floor(Math.random() * ASK_WANT_THOUGHTS.length)];
  }

  function currentNode() {
    if (typeof state === "undefined" || !state || !state.story || !state.story.nodes) return null;
    return state.story.nodes[state.nodeId] || null;
  }

  function currentTone() {
    try {
      if (typeof syncChatTone === "function") return syncChatTone();
    } catch (e) {}
    return (typeof state !== "undefined" && state && state.chatTone) || "cold";
  }

  function noteReply(line) {
    if (typeof state === "undefined" || !state || !line) return;
    state.recentBotReplies = (state.recentBotReplies || []).concat([line]).slice(-8);
  }

  // --- Wire into chat path ---
  function enhanceMatch(orig) {
    return function matchFreeChatIntent(userText) {
      var node = currentNode();
      var classified = classify(userText, { node: node, state: typeof state !== "undefined" ? state : null, tone: currentTone() });
      // sceneGoal: advance iff intent ∈ successIntents — never exact choice-label match as sole path
      if (node && node.sceneGoal && global.GuidePolicy && typeof global.GuidePolicy.isSuccess === "function") {
        if (!global.GuidePolicy.isSuccess(classified.id, node.sceneGoal)) {
          return null;
        }
        var mappedGoal = mapToNodeIntent(classified, node) || forceMapByIntentId(classified.id, node);
        if (mappedGoal) return mappedGoal;
        return null; // success intent but no node map — do not fall back to literal keys
      }
      var mapped = mapToNodeIntent(classified, node);
      if (mapped) return mapped;
      if (typeof orig === "function") {
        var hit = orig(userText);
        if (hit) return hit;
      }
      return null;
    };
  }

  function enhancePick(orig) {
    return function pickReplyWrapped(userText) {
      var node = currentNode();
      var classified = classify(userText, { node: node, state: typeof state !== "undefined" ? state : null, tone: currentTone() });
      var line = pickReply(classified, { node: node, state: typeof state !== "undefined" ? state : null, tone: currentTone() });
      if (line) return line;
      if (typeof orig === "function") return orig(userText);
      return "……";
    };
  }

  async function emitBot(reply) {
    if (typeof global.__ahDeliverBot === "function") {
      await global.__ahDeliverBot(reply);
      return;
    }
    await new Promise(function (r) { setTimeout(r, 320 + Math.random() * 520); });
    if (typeof setChatTyping === "function") setChatTyping(false);
    if (typeof appendChat === "function") appendChat("alex", reply);
    if (typeof pushChatMemory === "function") pushChatMemory("bot", reply);
    noteReply(reply);
    try {
      if (typeof audioPrefs !== "undefined" && !audioPrefs.voiceMute && typeof speakChat === "function") speakChat(reply);
    } catch (eEmit) {}
  }

  function enhanceSubmit(orig) {
    return async function handleChatSubmit(text) {
      var cleaned = String(text || "").trim();
      if (!cleaned) {
        if (typeof orig === "function") return orig(text);
        return;
      }
      var node = currentNode();
      var st = typeof state !== "undefined" ? state : null;
      var classified = classify(cleaned, { node: node, state: st, tone: currentTone() });

      // GuidePolicy path when node has sceneGoal
      if (node && node.sceneGoal && global.GuidePolicy && typeof global.GuidePolicy.decide === "function") {
        var decision = global.GuidePolicy.decide({
          intent: classified,
          sceneGoal: node.sceneGoal,
          memory: st && (st.chatUserLines || st.chatMemory || st.memoryChips || []), // full transcript also on state.chatUserLines/chatBotLines (cap 50)
          missCount: (st && st.guideMissCount) || 0,
          state: st,
          node: node,
          tone: currentTone()
        });
        if (decision && decision.advance) {
          if (st) {
            st.guideMissCount = 0;
            st.offTopicStreak = 0;
          }
          if (typeof orig === "function") return orig(text);
          return;
        }
        if (decision && !decision.advance) {
          if (st && st.chatBusy) return;
          if (st) st.chatBusy = true;
          if (typeof global.GuidePolicy.applyMissToState === "function") {
            global.GuidePolicy.applyMissToState(st, decision);
          } else if (st) {
            st.guideMissCount = decision.missCount || ((st.guideMissCount || 0) + 1);
          }
          if (typeof noteChatActivity === "function") noteChatActivity();
          if (typeof appendChat === "function") appendChat("user", cleaned);
          if (typeof pushChatMemory === "function") pushChatMemory("user", cleaned);
          var inputG = document.getElementById("chat-input");
          if (inputG) inputG.value = "";
          try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxClick(); } catch (eg0) {}
          if (typeof setChatTyping === "function") setChatTyping(true);
          if (typeof setUnread === "function") setUnread(0);

          if (decision.thought && typeof setThoughtVoice === "function") {
            setThoughtVoice(decision.thought);
          }
          if (decision.showChoices && typeof unlockFreeChatChoices === "function") {
            unlockFreeChatChoices(classified.id === "ask_want" ? "ask_want" : "off_topic_escalate");
          } else if (decision.showChoices && st) {
            st.freeChatChoicesVisible = true;
            document.body.classList.add("show-choices");
          }

          var steerG = "";
          try {
            if (global.GuidePolicy && typeof global.GuidePolicy.goalSteerPhrase === "function") {
              steerG = global.GuidePolicy.goalSteerPhrase(node.sceneGoal) || "";
            }
          } catch (eSteer) {}
          var replyG = decision.reply || steerG || PLAIN_NEXT;
          if (/(有什麼可以幫|很樂意為你|AI助手|語言模型)/i.test(replyG) || (/客服/.test(replyG) && !/唔做客服/.test(replyG))) {
            replyG = "我唔做客服。" + PLAIN_NEXT + (steerG || "");
          }
          await emitBot(replyG);
          try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxTransition(); } catch (eg2) {}
          if (st) st.chatBusy = false;
          if (typeof noteChatActivity === "function") noteChatActivity();
          return;
        }
      }

      // Legacy corridor ask_want (no sceneGoal): thought + unlock
      if (classified.id === "ask_want" && node && node.freeChat) {
        if (typeof state !== "undefined" && state.chatBusy) return;
        if (typeof state !== "undefined") state.chatBusy = true;
        if (typeof noteChatActivity === "function") noteChatActivity();
        if (typeof appendChat === "function") appendChat("user", cleaned);
        if (typeof pushChatMemory === "function") pushChatMemory("user", cleaned);
        var input = document.getElementById("chat-input");
        if (input) input.value = "";
        try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxClick(); } catch (e) {}
        if (typeof setChatTyping === "function") setChatTyping(true);
        if (typeof setUnread === "function") setUnread(0);

        if (typeof setThoughtVoice === "function") setThoughtVoice(askWantThought());
        if (typeof unlockFreeChatChoices === "function") {
          unlockFreeChatChoices("ask_want");
        } else if (typeof state !== "undefined") {
          state.freeChatChoicesVisible = true;
          document.body.classList.add("show-choices");
        }
        if (typeof state !== "undefined") state.offTopicStreak = 0;

        var reply = pickReply(classified, { node: node, state: typeof state !== "undefined" ? state : null, tone: currentTone() })
          || "你話我知你而家做邊樣。";
        await emitBot(reply);
        try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxTransition(); } catch (e3) {}
        if (typeof state !== "undefined") state.chatBusy = false;
        if (typeof noteChatActivity === "function") noteChatActivity();
        return;
      }

      // Legacy off_topic (no sceneGoal)
      if (classified.id === "off_topic" && node && node.freeChat) {
        if (typeof state !== "undefined" && state.chatBusy) return;
        if (typeof state !== "undefined") {
          state.chatBusy = true;
          state.offTopicStreak = (state.offTopicStreak || 0) + 1;
        }
        if (typeof noteChatActivity === "function") noteChatActivity();
        if (typeof appendChat === "function") appendChat("user", cleaned);
        if (typeof pushChatMemory === "function") pushChatMemory("user", cleaned);
        var input2 = document.getElementById("chat-input");
        if (input2) input2.value = "";
        try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxClick(); } catch (e4) {}
        if (typeof setChatTyping === "function") setChatTyping(true);
        if (typeof setUnread === "function") setUnread(0);

        var streak = (typeof state !== "undefined" && state.offTopicStreak) || 1;
        if (streak >= 2 && typeof setThoughtVoice === "function") {
          setThoughtVoice("你講開第二樣，等佢話我知做邊樣。");
        }
        if (streak >= 3 && typeof unlockFreeChatChoices === "function") {
          unlockFreeChatChoices("off_topic_escalate");
        }

        var reply2 = pickReply(classified, { node: node, state: typeof state !== "undefined" ? state : null, tone: currentTone() })
          || ("你講開第二樣，" + PLAIN_NEXT);
        if (/(有什麼可以幫|很樂意為你|AI助手|語言模型)/i.test(reply2) || (/客服/.test(reply2) && !/唔做客服/.test(reply2))) {
          var ask2 = "";
          try {
            if (node && node.sceneGoal && global.GuidePolicy && typeof global.GuidePolicy.goalSteerPhrase === "function") {
              ask2 = global.GuidePolicy.goalSteerPhrase(node.sceneGoal) || "";
            }
          } catch (eAsk2) {}
          reply2 = "我唔做客服。" + PLAIN_NEXT + ask2;
        }
        await emitBot(reply2);
        try { if (typeof AudioEngine !== "undefined") AudioEngine.sfxTransition(); } catch (e6) {}
        if (typeof state !== "undefined") state.chatBusy = false;
        if (typeof noteChatActivity === "function") noteChatActivity();
        return;
      }

      // enter_door / wait / refuse / agree → fall through to original (uses enhanced match)
      if (typeof orig === "function") return orig(text);
    };
  }

  function install() {
    if (typeof global.matchFreeChatIntent === "function" && !global.matchFreeChatIntent.__intent1) {
      global.matchFreeChatIntent = enhanceMatch(global.matchFreeChatIntent);
      global.matchFreeChatIntent.__intent1 = true;
    } else if (typeof matchFreeChatIntent === "function" && !matchFreeChatIntent.__intent1) {
      var m = enhanceMatch(matchFreeChatIntent);
      m.__intent1 = true;
      global.matchFreeChatIntent = m;
      try { matchFreeChatIntent = m; } catch (e) {}
    }

    if (typeof global.pickReply === "function" && !global.pickReply.__intent1) {
      global.pickReply = enhancePick(global.pickReply);
      global.pickReply.__intent1 = true;
    } else if (typeof pickReply === "function" && !pickReply.__intent1) {
      var p = enhancePick(pickReply);
      p.__intent1 = true;
      global.pickReply = p;
      try { pickReply = p; } catch (e2) {}
    }

    if (typeof global.handleChatSubmit === "function" && !global.handleChatSubmit.__intent1) {
      global.handleChatSubmit = enhanceSubmit(global.handleChatSubmit);
      global.handleChatSubmit.__intent1 = true;
    } else if (typeof handleChatSubmit === "function" && !handleChatSubmit.__intent1) {
      var h = enhanceSubmit(handleChatSubmit);
      h.__intent1 = true;
      global.handleChatSubmit = h;
      try { handleChatSubmit = h; } catch (e3) {}
    }
  }

  function selfCheckSoft(node) {
    node = node || {
      id: "n0",
      label: "走廊",
      freeChat: true,
      choices: [{ label: "推門" }, { label: "停低" }],
      intents: [
        { keys: ["推門", "開門", "入去"], next: "n0b", bucket: "leave" },
        { keys: ["停", "等等", "猶豫"], next: "n0b", tension: 2, bucket: "tired" }
      ],
      sceneGoal: { successIntents: ["enter_door", "wait"], optionalIntents: ["ask_want", "agree"], maxMisses: 3 }
    };
    var rows = [];
    var pass = 0;
    for (var i = 0; i < ACCEPTANCE_SOFT.length; i++) {
      var row = ACCEPTANCE_SOFT[i];
      var c = classify(row.text, { node: node });
      var ok = c.id === row.intent;
      if (ok) pass++;
      rows.push({ text: row.text, want: row.intent, got: c.id, ok: ok });
    }
    return { pass: pass, total: ACCEPTANCE_SOFT.length, rows: rows, version: "colloq1" };
  }

  var api = {
    INTENTS: INTENTS,
    classify: classify,
    looksNonsense: looksNonsense,
    mapToNodeIntent: mapToNodeIntent,
    forceMapByIntentId: forceMapByIntentId,
    pickReply: pickReply,
    isCorridor: isCorridor,
    install: install,
    selfCheckSoft: selfCheckSoft,
    ACCEPTANCE_SOFT: ACCEPTANCE_SOFT,
    version: "colloq-mix-20261205"
  };

  global.IntentEngine = api;

  // Install now and retry briefly (chat-guide wraps on interval).
  install();
  var ticks = 0;
  var timer = setInterval(function () {
    install();
    if (++ticks > 40) clearInterval(timer);
  }, 250);
})(typeof window !== "undefined" ? window : globalThis);
