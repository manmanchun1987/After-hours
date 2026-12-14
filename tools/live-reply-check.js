#!/usr/bin/env node
"use strict";
// tools/live-reply-check.js — checks the reply the player actually sees.
// Loads app.js (DOM stubs) + intent/guide scripts, runs GuidePolicy.decide through
// the app hook (playerFacingReply), across Vera / Elise / Sammi nodes.
// Gates: no scolding, no stamps, no 仍然, no stacked corridor door on a mid-node ask,
// CHAT-FIRST (showChoices false), and when the guide line carries the current ask the
// live reply keeps it (silence and flirt/boundary lines are exempt by design).
var fs = require("fs"), path = require("path"), vm = require("vm");
var ROOT = path.resolve(__dirname, "..");
function el(){var n={hidden:true,style:{setProperty(){},removeProperty(){}},classList:{toggle(){},add(){},remove(){},contains(){return false}},dataset:{},children:[],setAttribute(){},getAttribute(){return null},removeAttribute(){},hasAttribute(){return false},addEventListener(){},removeEventListener(){},appendChild(c){return c},insertBefore(c){return c},querySelector(){return el()},querySelectorAll(){return []},closest(){return null},getBoundingClientRect(){return {top:0,left:0,width:0,height:0,bottom:0,right:0}},play(){return Promise.resolve()},pause(){},load(){},className:"",textContent:"",innerHTML:"",value:"",id:""};return n;}
global.document={querySelector(){return el()},querySelectorAll(){return []},getElementById(){return el()},body:el(),documentElement:el(),addEventListener(){},readyState:"complete",createElement(){return el()}};
global.window=global; global.localStorage={getItem(){return null},setItem(){}};
global.fetch=()=>Promise.reject(new Error("no-net"));
global.speechSynthesis={cancel(){},speak(){},getVoices(){return []}};
global.matchMedia=()=>({matches:false,addEventListener(){}});
global.requestAnimationFrame=(fn)=>setTimeout(fn,0); global.innerHeight=800; global.addEventListener=()=>{};
function load(rel){var f=path.join(ROOT,rel); vm.runInThisContext(fs.readFileSync(f,"utf8"),{filename:f});}
["app.js","intent-patterns.js","intent-engine.js","guide-lines.js","guide-policy.js"].forEach(load);
var api = global.__ahThicken, st = api.state;

var NODES = [["alex","n0"],["alex","n1"],["alex","n2a"],["alex","vEn1"],["alex","ending_a"],["morgan","m1"],["morgan","m3"],["sam","s1"],["sam","s2x"]];
var PHRASES = ["嗯","😂","？","asdf","哈哈","我想","隨便啦","ok","好","應撐","I agree","k","然後呢","多謝","你話事","跳過","1",
  "今日天氣點","我好攰","我好攰呀","你好","點解","why","對唔住","我走先","你記得頭先嗰句","我想入去又想停低","ok but wait","入定唔入好",
  "唔想繼續","我唔明","what should I do","你係邊個","幫我","hehe","~~~"];
var SCOLD = /聽唔明|離題|夠喇|最後一次|砸鍵盤|砸字|亂打|亂碼/;
var STAMP = /走廊(?:仲)?開住|衫仍齊|衫仲齊|領口未扣|燈關住/;

var pass = 0, fails = [], rows = [];
NODES.forEach(function (pair) {
  var cast = pair[0], id = pair[1];
  var story = JSON.parse(fs.readFileSync(path.join(ROOT, "data", cast + ".json"), "utf8"));
  if (!story.nodes[id] || !story.nodes[id].sceneGoal) return;
  PHRASES.forEach(function (text) {
    st.storyId = cast; st.story = story; st.nodeId = id;
    st.heat = 20; st.tension = 15; st.currentMood = "cold"; st.chatTone = "cold"; st.callMode = false; st.chatBusy = false;
    st.playerFacts = []; st.factTurn = 0; st.memories = []; st.chatUserLines = []; st.chatBotLines = []; st.chatTopics = [];
    st.recentBotReplies = []; st.replyLedger = {}; st.replyCursor = {}; st.spokenTurns = []; st.openPlayer = null; st.guideMissCount = 0;
    var node = Object.assign({ id: id }, story.nodes[id]);
    var goal = node.sceneGoal;
    var c = IntentEngine.classify(text, { node: node, state: st, tone: "cold" });
    var d = GuidePolicy.decide({ intent: { id: c.id, text: text, score: c.score, fault: c.fault || "", mixed: c.mixed || [] }, text: text, node: node, sceneGoal: goal, state: st, missCount: 0, tone: "cold" });
    var guide = d && d.reply;
    var live = guide;
    if (d && !d.advance && guide) { api.notePlayerTurn(text); live = api.playerFacingReply(text, c.id, guide); }
    var bad = [];
    if (d && d.showChoices) bad.push("show_choices");
    if (d && !d.advance) {
      var r = String(live || "");
      if (!r.trim()) bad.push("empty");
      if (SCOLD.test(r)) bad.push("scolding");
      if (STAMP.test(r)) bad.push("stamp");
      if (/仍然/.test(r)) bad.push("still");
      var ask = String(goal.ask || "").trim();
      var core = ask.replace(/[？?。．!\s]+$/g, "");
      if (ask && ask.indexOf("推門") < 0 && /推門入去，定停低/.test(r)) bad.push("stacked_door");
      var exempt = /^(?:……|。+|…+|\.\.\.)$/.test(text) || c.id === "flirt" || /鐘意|中意|錫|攬|親|摸|脫|靚/.test(text);
      if (core && guide && String(guide).indexOf(core) >= 0 && r.indexOf(core) < 0 && !exempt) bad.push("live_dropped_ask");
    }
    rows.push({ cast: cast, id: id, text: text, intent: c.id, advance: !!(d && d.advance), live: d && d.advance ? "(advance)" : live, bad: bad });
    if (bad.length) fails.push(cast + "/" + id + " " + JSON.stringify(text) + " -> " + JSON.stringify(live) + " :: " + bad.join(","));
    else pass++;
  });
});
console.log("live-reply-check " + pass + " PASS / " + fails.length + " FAIL / " + rows.length);
fails.forEach(function (f) { console.log("FAIL " + f); });
if (process.argv.indexOf("--show") >= 0) rows.forEach(function (r) { console.log(r.cast + "/" + r.id + " " + JSON.stringify(r.text) + " [" + r.intent + "] " + JSON.stringify(r.live)); });
process.exit(fails.length && process.argv.indexOf("--strict") >= 0 ? 1 : 0);
