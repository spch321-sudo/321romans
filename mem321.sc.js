/* 321圣经讲义 · 记在心里（mem321.js，罗马书）
   把「读过」变成「记住」：每章一页记忆练习（一句带走、三字诀、一幅画面、阖上回想、对我说话、今天就做、讲给一个人），
   再加首页的「今日复习」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好间隔拉长，忘了就从头来。
   资料只存在这支手机（S.mem）。与主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；题目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第几次答对之后，隔几天再复习 */
const MEM_MAX = 12;                         /* 一天最多几张，约三分钟 */
const MEM_BANK = {
  1: { ask: ["这福音本是甚么？要救谁？",16,16], cloze: ["神的大能","一切相信的"],
       keys: [["耻","保罗不以福音为耻，因为福音是神的大能，要救一切相信的","1:14–16"],["义","神的义正在福音上显明，本于信，以致于信；义人必因信得生","1:17"],["怒","神的忿怒从天上显明在一切不虔不义、阻挡真理的人身上","1:18–32"]],
       pic: "一个人站在罗马的街口，手里捧着一卷小小的书信，不低头；背后的天空，一道光从上往下，照在所有人的脸上。" },
  2: { ask: ["你在甚么事上论断人，就在甚么事上怎样？",1,1], cloze: ["论断人的","无可推诿"],
       keys: [["论","论断人的，在什么事上论断人，就在什么事上定自己的罪","2:1–3"],["慈","神的恩慈、宽容、忍耐，是领人悔改","2:4–11"],["心","真犹太人与真割礼是里面的，是心里的，在乎灵","2:17–29"]],
       pic: "一个人高高举起一把尺指向别人，尺的影子却落在自己脚边；身后有一只手，轻轻按在他的肩上。" },
  3: { ask: ["神的义是怎样显明出来的？",21,22], cloze: ["神的义","律法以外"],
       keys: [["罪","犹太人和希腊人都在罪恶之下，没有义人，连一个也没有","3:9–20"],["赎","蒙神的恩典，因基督耶稣的救赎，就白白地称义","3:21–26"],["信","人称义是因着信，不在乎遵行律法，也没有可夸的","3:27–31"]],
       pic: "一座审判的天平，所有人的手都伸不到上面；天平旁边，一个十字架的影子落下，一张写满名字的债单被划掉。" },
  4: { ask: ["亚伯拉罕信神，这就算为他的甚么？",3,3], cloze: ["不做工的","称罪人为义"],
       keys: [["算","亚伯拉罕信神，这就算为他的义；工价是该得的，义却是算给人的","4:1–8"],["父","亚伯拉罕作一切信的人的父，不论受割礼或未受割礼","4:9–17"],["信","他的信心不软弱，满心相信神所应许的必能做成","4:18–25"]],
       pic: "一位老人仰望满天星斗，手里甚么也没有；天空像是在他的帐篷上方，一颗一颗数不完。" },
  5: { ask: ["基督在甚么时候为我们死？",6,8], cloze: ["还作罪人","神的爱"],
       keys: [["和","我们因信称义，就与神相和，并进入所站的恩典中","5:1–5"],["爱","基督在我们还作罪人的时候为我们死，神的爱就显明了","5:6–11"],["王","死因亚当作了王，恩典也藉着义作王，叫人得永生","5:12–21"]],
       pic: "两个人隔着一条河，河上横着一座十字架形的桥；桥下的水面，映出一座小小的宝座，上面坐着的是恩典。" },
  6: { ask: ["罪的工价是甚么？神的恩赐是甚么？",23,23], cloze: ["当看自己是死的","当看自己是活的"],
       keys: [["死","我们受洗归入他的死，旧人与他同钉十字架，向罪是死的","6:1–10"],["活","要看自己向罪是死的，向神在基督耶稣里是活的","6:11–14"],["奴","从罪的奴仆得释放，作了义的奴仆，结局就是永生","6:15–23"]],
       pic: "一个旧的衣柜被关上，锁链落在地上；另一个人从墓里走出，穿着新衣，向光走去。" },
  7: { ask: ["保罗喊出的苦，和他的答案是甚么？",24,25], cloze: ["我真是苦啊","取死的身体"],
       keys: [["律","律法是圣洁的，叫我知道何为罪；叫我死的乃是罪","7:1–13"],["战","立志为善由得我，行出来由不得我；肢体中另有个律交战","7:14–23"],["谢","我真是苦啊！感谢神，靠着主耶稣基督就能脱离","7:24–25"]],
       pic: "一个人两只手被两条相反的绳子拉扯；他仰头呼喊，天上垂下第三条绳子，稳稳地把他提起来。" },
  8: { ask: ["在基督耶稣里的人，如今怎样？",1,2], cloze: ["基督耶稣里","不定罪"],
       keys: [["免","在基督耶稣里的人不被定罪，圣灵的律释放了我","8:1–4"],["灵","被神的灵引导的都是神的儿子，圣灵也帮助我们的软弱","8:5–27"],["爱","没有甚么能使我们与神在基督耶稣里的爱隔绝","8:28–39"]],
       pic: "一张被撕掉的判决书飘落；一个孩子被抱在怀里，在风暴中抬头，天上有一只看不见的手，紧紧握住他。" },
  9: { ask: ["谁才算是亚伯拉罕应许的后裔？",7,8], cloze: ["神的话","落了空"],
       keys: [["忧","保罗为同胞大有忧愁，心里时常伤痛，甚至愿意自己被咒诅","9:1–5"],["怜","神的话没有落空；这不在乎人的行为，只在乎发怜悯的神","9:6–29"],["信","外邦人因信得了义；以色列人凭行为求，跌在绊脚石上","9:30–33"]],
       pic: "一个人在夜里为远方的亲人流泪；他脚前的路上，有一块石头，石头上面，刻着一个小小的锡安。" },
  10: { ask: ["怎样就必得救？",9,10], cloze: ["离你不远","你口里","你心里"],
       keys: [["近","这道离你不远，正在你口里，在你心里","10:1–8"],["口","口里认耶稣为主，心里信神叫他从死里复活，就必得救","10:9–13"],["脚","报福音、传喜信的人，脚踪何等佳美；信道是从听道来的","10:14–21"]],
       pic: "一张嘴，一颗心，在同一个画面里靠得很近；窗外有一双行走中的脚，从山上走下，往城里走去。" },
  11: { ask: ["神的恩赐和选召是怎样的？",29,29], cloze: ["深哉","智慧","知识"],
       keys: [["余","神照着拣选的恩典，仍然留下余数","11:1–10"],["枝","野橄榄枝接在好橄榄树上，不可自高，要惧怕","11:11–24"],["深","深哉，神丰富的智慧和知识！万有都本于他、归于他","11:25–36"]],
       pic: "一棵老橄榄树，有些枝子被折下，有些新枝接上；树顶的天空，一圈一圈向外展开，深不见底。" },
  12: { ask: ["保罗劝我们把身体怎样献上？",1,1], cloze: ["效法","心意更新","变化"],
       keys: [["献","因着神的慈悲，将身体献上，当作活祭","12:1"],["变","不要效法这个世界，只要心意更新而变化；各人用恩赐服事","12:2–8"],["爱","爱人不可虚假；要同乐同哭，不以恶报恶，要以善胜恶","12:9–21"]],
       pic: "一个人把双手捧着自己放在祭坛上，却没有烟；他站起来，转身，把手伸向身旁的人。" },
  13: { ask: ["爱人的人完全了甚么？",8,10], cloze: ["披戴","主耶稣基督","肉体安排"],
       keys: [["顺","在上有权柄的，人人当顺服；凡人所当得的，就给他","13:1–7"],["爱","凡事都不可亏欠人，惟有彼此相爱；爱完全了律法","13:8–10"],["穿","黑夜将尽，要脱去暗昧的行为，披戴主耶稣基督","13:11–14"]],
       pic: "天快亮了，一个人把旧衣放在床边，双手穿上一件光亮的长袍；窗外，第一道晨光正好落在他的肩上。" },
  14: { ask: ["神的国不在乎甚么，只在乎甚么？",17,17], cloze: ["彼此接纳","如同基督"],
       keys: [["接","信心软弱的，你们要接纳，不要辩论；神已经收纳他了","14:1–4"],["主","活着是为主活，死了是为主死，我们都是主的人，都要站在神的台前","14:5–12"],["爱","不可叫弟兄跌倒；神的国在乎公义、和平、喜乐，要追求和睦","14:13–23"]],
       pic: "一张长桌，两边坐着吃不同食物的人；桌子中央，有一个杯子，所有人都伸手举向它。" },
  15: { ask: ["谁是我们彼此接纳的榜样？",7,7], cloze: ["担代","软弱","不求自己的喜悦"],
       keys: [["扛","坚固的人应该担代不坚固人的软弱，不求自己的喜悦，如同基督","15:1–7"],["盼","圣经叫我们得着盼望；使人有盼望的神，将喜乐平安充满我们","15:8–13"],["路","保罗向外邦传福音，要往西班牙去，并为耶路撒冷的圣徒供给","15:14–33"]],
       pic: "一个人弯腰，背着另一个人过河；水里倒映出一个更大的人影，在更前面背着他们两个。" },
  16: { ask: ["保罗向谁祈愿荣耀归与他？",25,27], cloze: ["荣耀","全智的神","直到永远"],
       keys: [["荐","保罗举荐女执事非比，请教会为主接待她，帮助她","16:1–2"],["名","保罗一个一个问安，连名字、家人、劳苦都记得","16:3–16"],["荣","愿荣耀因耶稣基督归与独一全智的神，直到永远","16:25–27"]],
       pic: "一份长长的名单摊在桌上，每一个名字旁边都有一朵小小的光；名单的尽头，是一道直直向上的光柱。" }
};
const MEM_TIPS = [
  ['阖上再想', '读十遍不如阖上课文想一遍。想不起来也没关系，「用力想」的那一下，正是记忆在生根。'],
  ['隔几天再想', '刚读完的一两天忘得最快。在快忘未忘的时候拉回来一次，就能记得更久，所以复习要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只带走一句金句、三个字。抓得住的，才带得走。'],
  ['配一幅画面', '文字加上画面，记忆就多一个把手。想到那个画面，经文就跟着回来。'],
  ['连到自己', '问一句「这跟我有甚么关系」。与自己生命有关的，心会自动留下来。'],
  ['讲给一个人', '能讲给别人听，才是真的懂了。讲的时候，自己记得最牢。'],
  ['睡前三十秒', '睡前把金句在心里过一遍，睡着的时候，大脑会替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^罗/, '罗马书 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '罗马书 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取经文（和合本），不另外改写 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章节也要记：出处一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎么说？连章节一起背出来。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章节', q:`「${m.mv.t}」这句话在圣经哪一卷、第几章第几节？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字诀', q:`第 ${n} 章的三个字是哪三个？各代表甚么？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'经文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想题', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入复习，明天开始'); render();
}
function memGrade(id, g){   /* g：2 记得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「记忆」分页 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮几个字 →（看答案）整句显示 →（再全部遮起来）整句遮住 →（看答案）整句显示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起来'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 点金句：整句遮住／恢复 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【罗马书 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三个字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的领受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的时候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321罗马书讲义';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已复制，贴给你想分享的那一位'); return; } catch(e){}
  prompt('请复制下面的内容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句带走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">点一下，金句和章节就一起遮住，试着连章节背出来；再点一下恢复。</p>
    <p class="muted" style="margin:0 0 6px">遮住几个字和章节，先在心里补上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 听金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字诀</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每个字代表甚么，再点开。点答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚么？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅画面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">闭上眼睛，把这幅画面在心里看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　阖上回想</p><p class="muted" style="margin:0 0 4px">不翻课文，先说出来（说出声音更好），再看答案。想不起来也没关系。</p>
    <p class="muted sm" style="margin:0 0 4px">看过答案后，点一下答案就遮住，默想、说出来；再点一下，对照自己说的对不对。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的话说：这一章最重要的一件事是甚么？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　这一章要我这一周做甚么？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　对我说话</p><p class="muted" style="margin:0 0 8px">这一章，神对我说了甚么？写一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="这一章，我最大的领受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">讲好时间和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚饭后、开会前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的时候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太说一句感谢" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　讲给一个人</p><p class="muted" style="margin:0 0 10px">把金句、三个字和你的领受，传给你的「2」或小家。讲过一次，自己记得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享这一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔几天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 这一章已加入复习。到期的卡片会出现在首页「今日复习」。</p><button class="btn" onclick="go('today')">回首页</button>`
             : `<p style="margin:0 0 10px">把这一章加入「今日复习」：明天、第 3 天、第 7 天、第 21 天、两个月后，各回想一次，每次约三分钟。</p><button class="btn pri" onclick="memOn(${n})">加入每日复习</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心里过一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>为甚么这样记得住？七个要诀</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是松土浇水，叫真理生根结果的是圣灵。「我将你的话藏在心里，免得我得罪你。」（诗篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 讲义分页最后的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">记在心里</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">点金句可连章节一起遮住／恢复</p>
    <p style="margin:0 0 12px">三个字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做这一课的记忆练习</button>
    <p class="muted sm" style="margin:10px 0 0">读完先别走：阖上课文想一遍，比再读一遍记得更久。</p></div>`;
}
/* 首页的「今日复习」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0 0 10px">读过容易忘。读完一章，到那一章的「记忆」分页做一次练习，再加入复习，真理就一步步存在心里。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的记忆练习</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 张卡片到期，约三分钟。${sk ? `已连续 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">开始复习</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日复习</p><p style="margin:0">${memDoneToday() ? '✓ 今天的复习做完了。' : '今天没有到期的卡片。'}${sk ? `已连续 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天后'}。` : ''}</p></div>`;
}

/* ---------- 复习画面（盖在最上层） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天没有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混着复习 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日复习　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">关闭</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 选项每次换位置，免得只记住「第几个」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心里（或开口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你记得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">记得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答对了。' : '再记一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一张</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，这一轮最后再看一次（不重复计分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日复习</span><button class="btn" onclick="memClose()">关闭</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的复习做完了</p>
    <p>${MEM_ST.all} 张里记得 ${MEM_ST.ok} 张。${r.streak.n > 1 ? `已连续 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `还有 ${left} 张到期，可以明天再做。` : (nx ? `下一次复习：${dd <= 1 ? '明天' : dd + ' 天后'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我将你的话藏在心里，免得我得罪你。」（诗篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本档比主程式晚载入：首页已经画过一次，补画一次让「今日复习」出现 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
