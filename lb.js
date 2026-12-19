// ZAKOVAT PLUS: umumiy haftalik reyting (bot serveriga ulanadi)
(function () {
  var API = "https://l0x7y1lqxn.apps.bot-hosting.cloud";
  var tg = window.Telegram && Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }
  var initData = (tg && tg.initData) || "";

  try {
    var u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u && !S.name) { S.name = u.first_name || u.username || "O‘yinchi"; save(); }
  } catch (e) {}

  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  async function api(path, body) {
    try {
      var r = await fetch(API + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.assign({ initData: initData }, body))
      });
      var j = null;
      try { j = await r.json(); } catch (e) {}
      return { status: r.status, j: j };
    } catch (e) { return { status: 0, j: null }; }
  }

  function pend() {
    if (S.swid !== S.wid) { S.swid = S.wid; S.sy = 0; }
    if (!S.sy || S.week < S.sy) S.sy = Math.min(S.sy || 0, S.week);
    return S.week - S.sy;
  }

  var busy = false, timer = null;
  async function flush() {
    if (busy || !initData) return;
    busy = true;
    try {
      for (var i = 0; i < 12; i++) {
        var p = pend();
        if (p <= 0) break;
        var c = Math.min(150, p);
        var r = await api("/score", { points: c });
        if (r.status === 200) { S.sy += c; save(); }
        else if (r.status === 429) { await sleep(8500); }
        else break;
      }
    } catch (e) {}
    busy = false;
  }

  push = function () { clearTimeout(timer); timer = setTimeout(flush, 1500); };

  board = async function () {
    app.innerHTML =
      '<button class="bk" id="b">← Orqaga</button>' +
      '<div class="logo">🏆 Haftalik <span>reyting</span></div>' +
      '<p class="mu" id="wk">Top 10 · har hafta yangilanadi</p>' +
      '<div id="L" class="mu">Yuklanmoqda…</div>';
    $("#b").onclick = home;
    var L = $("#L");
    if (!initData) {
      L.textContent = "Reytingni ko‘rish uchun o‘yinni Telegram’dagi bot orqali oching.";
      return;
    }
    await Promise.race([flush(), sleep(3000)]);
    var r = await api("/top", {});
    if (r.status !== 200 || !r.j || !r.j.ok) {
      L.textContent = "Reyting yuklanmadi. Keyinroq urinib ko‘ring.";
      return;
    }
    var j = r.j;
    $("#wk").textContent = "Top 10 · hafta " + j.week + " · har hafta yangilanadi";
    if (!j.rows.length) { L.textContent = "Hali hech kim ball to‘plamagan."; return; }
    L.className = "";
    var row = function (x, rk) {
      return '<div class="r ' + (rk <= 3 ? "r" + rk : "") + " " + (x.me ? "me" : "") + '">' +
        '<span class="rk">' + (["👑", "🥈", "🥉"][rk - 1] || rk) + "</span>" +
        '<div class="av">' + esc((x.name || "?")[0].toUpperCase()) + "</div>" +
        '<div class="nm">' + esc(x.name || "Noma’lum") + "</div>" +
        '<div class="sc">' + x.score + " ball</div></div>";
    };
    var html = j.rows.map(function (x, n) { return row(x, n + 1); }).join("");
    if (j.me && j.me.rank > 10) {
      html += '<p class="mu c">…</p>' + row({ name: S.name || "Siz", score: j.me.score, me: true }, j.me.rank);
    }
    L.innerHTML = html;
  };

  home();
  flush();
})();
