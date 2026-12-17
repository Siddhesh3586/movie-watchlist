(function () {
  "use strict";

  var CATALOG = [
    {id:"3idiots",title:"3 Idiots",year:2009,genre:"Comedy",runtime:170,director:"Rajkumar Hirani",lang:"Hindi",moods:["feel-good","friends","inspiring"],synopsis:"Three engineering students, one vanished friend, and a decade-old promise to settle.",c:["#b3541e","#5e2a10"]},
    {id:"dangal",title:"Dangal",year:2016,genre:"Drama",runtime:161,director:"Nitesh Tiwari",lang:"Hindi",moods:["inspiring","family","tearjerker"],synopsis:"A former wrestler trains his daughters to fight — in the ring and against every expectation.",c:["#7a4a1f","#33200d"]},
    {id:"lagaan",title:"Lagaan",year:2001,genre:"Drama",runtime:224,director:"Ashutosh Gowariker",lang:"Hindi",moods:["inspiring","epic","feel-good"],synopsis:"A village bets its taxes on a cricket match against the British. Three hours, zero dull minutes.",c:["#8a6d1f","#3d2f0a"]},
    {id:"andhadhun",title:"Andhadhun",year:2018,genre:"Thriller",runtime:139,director:"Sriram Raghavan",lang:"Hindi",moods:["twisty","dark","edge-of-seat"],synopsis:"A pianist pretending to be blind witnesses something he really should not have.",c:["#37474f","#12181c"]},
    {id:"taare",title:"Taare Zameen Par",year:2007,genre:"Drama",runtime:165,director:"Aamir Khan",lang:"Hindi",moods:["tearjerker","family","inspiring"],synopsis:"A boy who sees the world differently, and the one teacher who actually looks.",c:["#2e6f6a","#12332f"]},
    {id:"sholay",title:"Sholay",year:1975,genre:"Action",runtime:204,director:"Ramesh Sippy",lang:"Hindi",moods:["epic","friends","classic"],synopsis:"Two small-time crooks, one ruthless dacoit, and dialogues India still quotes daily.",c:["#a33b1f","#471809"]},
    {id:"znmd",title:"Zindagi Na Milegi Dobara",year:2011,genre:"Comedy",runtime:155,director:"Zoya Akhtar",lang:"Hindi",moods:["friends","feel-good","travel"],synopsis:"Three friends, one road trip through Spain, and everything they have been avoiding.",c:["#1f6f8b","#0d2f3d"]},
    {id:"tumbbad",title:"Tumbbad",year:2018,genre:"Horror",runtime:104,director:"Rahi Anil Barve",lang:"Hindi",moods:["dark","atmospheric","twisty"],synopsis:"Greed, a cursed village, and a god who should never be fed. Gorgeous and rotten.",c:["#4a2c14","#1c1006"]},
    {id:"shawshank",title:"The Shawshank Redemption",year:1994,genre:"Drama",runtime:142,director:"Frank Darabont",lang:"English",moods:["inspiring","tearjerker","classic"],synopsis:"Hope is a good thing, maybe the best of things. A prison story that earns every tear.",c:["#3d5a73","#16242f"]},
    {id:"inception",title:"Inception",year:2010,genre:"Sci-Fi",runtime:148,director:"Christopher Nolan",lang:"English",moods:["mind-bending","edge-of-seat","epic"],synopsis:"A thief who steals from dreams takes one last job: planting an idea instead.",c:["#44546a","#171e28"]},
    {id:"interstellar",title:"Interstellar",year:2014,genre:"Sci-Fi",runtime:169,director:"Christopher Nolan",lang:"English",moods:["epic","tearjerker","mind-bending"],synopsis:"Through a wormhole to save humanity, with a father's promise ticking underneath.",c:["#5a4632","#211710"]},
    {id:"parasite",title:"Parasite",year:2019,genre:"Thriller",runtime:132,director:"Bong Joon Ho",lang:"Korean",moods:["twisty","dark","edge-of-seat"],synopsis:"A poor family cons its way into a rich household. Then the basement door opens.",c:["#4c6440","#1d2817"]},
    {id:"spirited",title:"Spirited Away",year:2001,genre:"Animation",runtime:125,director:"Hayao Miyazaki",lang:"Japanese",moods:["feel-good","atmospheric","family"],synopsis:"A girl wanders into a bathhouse for spirits and has to work her way back to her name.",c:["#a3402f","#4a1a12"]},
    {id:"coco",title:"Coco",year:2017,genre:"Animation",runtime:105,director:"Lee Unkrich",lang:"English",moods:["family","tearjerker","feel-good"],synopsis:"A boy crosses into the Land of the Dead chasing music and a family secret.",c:["#7a3b69","#33172c"]},
    {id:"whiplash",title:"Whiplash",year:2014,genre:"Drama",runtime:106,director:"Damien Chazelle",lang:"English",moods:["edge-of-seat","dark","inspiring"],synopsis:"A drummer, a conductor from hell, and the price of being great. Not quite my tempo.",c:["#8c6a1d","#3a2b08"]},
    {id:"darkknight",title:"The Dark Knight",year:2008,genre:"Action",runtime:152,director:"Christopher Nolan",lang:"English",moods:["dark","edge-of-seat","epic"],synopsis:"Batman meets an agent of chaos who turns Gotham's rules into the joke.",c:["#2f3b46","#0e141a"]},
    {id:"pulp",title:"Pulp Fiction",year:1994,genre:"Crime",runtime:154,director:"Quentin Tarantino",lang:"English",moods:["twisty","classic","dark"],synopsis:"Hitmen, a boxer, a briefcase — told out of order and quoted ever since.",c:["#9c2b23","#3d0f0c"]},
    {id:"godfather",title:"The Godfather",year:1972,genre:"Crime",runtime:175,director:"Francis Ford Coppola",lang:"English",moods:["classic","epic","dark"],synopsis:"An offer you cannot refuse, and a family business that eats the family.",c:["#3a332a","#14110d"]},
    {id:"amelie",title:"Amélie",year:2001,genre:"Romance",runtime:122,director:"Jean-Pierre Jeunet",lang:"French",moods:["feel-good","atmospheric","romantic"],synopsis:"A shy Parisian quietly rearranges strangers' lives toward happiness — then her own.",c:["#5d7a35","#26331a"]},
    {id:"yourname",title:"Your Name",year:2016,genre:"Animation",runtime:106,director:"Makoto Shinkai",lang:"Japanese",moods:["romantic","tearjerker","mind-bending"],synopsis:"Two teenagers keep waking up in each other's bodies as a comet crosses the sky.",c:["#3e6b8c","#18303f"]},
    {id:"madmax",title:"Mad Max: Fury Road",year:2015,genre:"Action",runtime:120,director:"George Miller",lang:"English",moods:["edge-of-seat","epic","atmospheric"],synopsis:"A two-hour chase across a desert of fire and chrome. Witness it.",c:["#b35c1e","#4d2608"]},
    {id:"getout",title:"Get Out",year:2017,genre:"Horror",runtime:104,director:"Jordan Peele",lang:"English",moods:["dark","twisty","edge-of-seat"],synopsis:"A weekend meeting the girlfriend's parents goes somewhere very, very wrong.",c:["#33413a","#121a16"]},
    {id:"grandbudapest",title:"The Grand Budapest Hotel",year:2014,genre:"Comedy",runtime:99,director:"Wes Anderson",lang:"English",moods:["feel-good","atmospheric","twisty"],synopsis:"A legendary concierge, a stolen painting, and symmetry in every single frame.",c:["#a85d68","#47262c"]},
    {id:"oldboy",title:"Oldboy",year:2003,genre:"Thriller",runtime:120,director:"Park Chan-wook",lang:"Korean",moods:["dark","twisty","edge-of-seat"],synopsis:"Imprisoned 15 years without explanation, then released. The answer is worse.",c:["#5c3a4d","#25151f"]}
  ];

  var KEY = "movie-watchlist-v1";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = load();
  var tab = "all", genre = "All", mood = "All", query = "", sort = "curated";
  var openId = null, lastFocus = null;

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === "object") {
        s.status = s.status || {}; s.ratings = s.ratings || {};
        s.favs = s.favs || []; s.notes = s.notes || {}; s.custom = s.custom || [];
        return s;
      }
    } catch (e) { /* fresh start */ }
    return {status:{}, ratings:{}, favs:[], notes:{}, custom:[], theme:"dark"};
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function allFilms() { return CATALOG.concat(state.custom); }
  function film(id) { return allFilms().filter(function (f) { return f.id === id; })[0]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function fmtRuntime(min) {
    if (!min) return "—";
    var h = Math.floor(min / 60), m = min % 60;
    return h ? h + "h " + (m ? m + "m" : "") : m + "m";
  }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), empty = $("empty"), toastTimer = null;

  function toast(msg) {
    var t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- theme ---------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    var btn = $("themeBtn");
    var dark = (state.theme || "dark") === "dark";
    btn.textContent = dark ? "☀" : "☾";
    btn.setAttribute("aria-label", dark ? "Switch to light matinee theme" : "Switch to dark cinema theme");
  }
  $("themeBtn").addEventListener("click", function () {
    state.theme = (state.theme === "light") ? "dark" : "light";
    save(); applyTheme();
    toast(state.theme === "light" ? "Matinee mode ☀" : "Cinema mode — lights down 🌙");
  });

  /* ---------- marquee ---------- */
  (function () {
    var words = "Now showing ✦ Your watchlist ✦ No spoilers ✦ Popcorn recommended ✦ ";
    $("marqueeTrack").textContent = words.repeat(4);
  })();

  /* ---------- filters ---------- */
  function buildChips() {
    var genres = ["All"], moods = ["All"];
    allFilms().forEach(function (f) {
      if (genres.indexOf(f.genre) < 0) genres.push(f.genre);
      (f.moods || []).forEach(function (m) { if (moods.indexOf(m) < 0) moods.push(m); });
    });
    $("genreChips").innerHTML = genres.map(function (g) {
      return '<button type="button" class="chip' + (g === genre ? " active" : "") +
        '" data-genre="' + esc(g) + '" aria-pressed="' + (g === genre) + '">' + esc(g) + "</button>";
    }).join("");
    $("moodChips").innerHTML = moods.map(function (m) {
      return '<button type="button" class="chip' + (m === mood ? " active" : "") +
        '" data-mood="' + esc(m) + '" aria-pressed="' + (m === mood) + '">' +
        (m === "All" ? "Any mood" : esc(m)) + "</button>";
    }).join("");
  }
  $("genreChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-genre]"); if (!b) return;
    genre = b.getAttribute("data-genre"); buildChips(); render();
  });
  $("moodChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-mood]"); if (!b) return;
    mood = b.getAttribute("data-mood"); buildChips(); render();
  });
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      tab = t.getAttribute("data-tab");
      document.querySelectorAll(".tab").forEach(function (x) {
        x.classList.toggle("active", x === t);
        x.setAttribute("aria-selected", x === t ? "true" : "false");
      });
      render();
    });
  });
  $("sortSelect").addEventListener("change", function () { sort = this.value; render(); });
  $("searchInput").addEventListener("input", function () {
    query = this.value.trim().toLowerCase();
    $("clearSearch").hidden = !query;
    render();
  });
  $("clearSearch").addEventListener("click", function () {
    $("searchInput").value = ""; query = ""; this.hidden = true; render();
    $("searchInput").focus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault(); $("searchInput").focus();
    }
    if (e.key === "Escape") { closeSheets(); }
  });

  function visibleFilms() {
    var list = allFilms().filter(function (f) {
      if (tab === "want" && state.status[f.id] !== "want") return false;
      if (tab === "watched" && state.status[f.id] !== "watched") return false;
      if (tab === "fav" && state.favs.indexOf(f.id) < 0) return false;
      if (genre !== "All" && f.genre !== genre) return false;
      if (mood !== "All" && (f.moods || []).indexOf(mood) < 0) return false;
      if (query) {
        var hay = (f.title + " " + f.director + " " + f.genre + " " + f.lang + " " +
          (f.moods || []).join(" ") + " " + f.year).toLowerCase();
        if (hay.indexOf(query) < 0) return false;
      }
      return true;
    });
    var by = {
      "year-desc": function (a, b) { return (b.year || 0) - (a.year || 0); },
      "year-asc": function (a, b) { return (a.year || 0) - (b.year || 0); },
      "runtime-asc": function (a, b) { return (a.runtime || 9999) - (b.runtime || 9999); },
      "runtime-desc": function (a, b) { return (b.runtime || 0) - (a.runtime || 0); },
      "rating-desc": function (a, b) { return (state.ratings[b.id] || 0) - (state.ratings[a.id] || 0); },
      "title": function (a, b) { return a.title.localeCompare(b.title); }
    };
    if (by[sort]) list.sort(by[sort]);
    return list;
  }

  /* ---------- cards ---------- */
  function starsHTML(f) {
    var r = state.ratings[f.id] || 0, out = '<div class="stars" role="group" aria-label="Your rating for ' + esc(f.title) + '">';
    for (var i = 1; i <= 5; i++) {
      out += '<button type="button" class="star' + (i <= r ? " on" : "") + '" data-rate="' + i +
        '" data-id="' + f.id + '" aria-label="Rate ' + i + ' star' + (i > 1 ? "s" : "") +
        '" aria-pressed="' + (i === r) + '">★</button>';
    }
    out += "<small>" + (r ? r + "/5" : "rate it") + "</small></div>";
    return out;
  }
  function cardHTML(f, i) {
    var st = state.status[f.id], fav = state.favs.indexOf(f.id) >= 0;
    var badge = st === "watched" ? "✓ Watched" : st === "want" ? "🎟 On your list" : "";
    return '<article class="movie" style="transition-delay:' + Math.min(i, 10) * 55 + 'ms">' +
      '<button type="button" class="poster" data-open="' + f.id + '" aria-label="Details for ' + esc(f.title) + '"' +
        ' style="background:linear-gradient(150deg,' + f.c[0] + "," + f.c[1] + ')">' +
        (badge ? '<span class="badge-state">' + badge + "</span>" : "") +
        '<span class="big-letter" aria-hidden="true">' + esc(f.title.charAt(0)) + "</span>" +
        '<span class="p-genre">' + esc(f.genre) + " · " + esc(f.lang) + "</span>" +
        '<span class="p-title">' + esc(f.title) + "</span>" +
        '<span class="p-year">' + (f.year || "") + " · " + fmtRuntime(f.runtime) + "</span>" +
      "</button>" +
      '<div class="movie-body">' +
        '<p class="meta">dir. ' + esc(f.director || "—") + "</p>" +
        '<p class="synopsis">' + esc(f.synopsis || "") + "</p>" +
        '<div class="mood-tags">' + (f.moods || []).map(function (m) {
          return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
        starsHTML(f) +
        '<div class="card-actions">' +
          '<button type="button" class="act want' + (st === "want" ? " on" : "") + '" data-act="want" data-id="' + f.id + '" aria-pressed="' + (st === "want") + '">' +
            (st === "want" ? "🎟 Listed" : "+ Watchlist") + "</button>" +
          '<button type="button" class="act watched' + (st === "watched" ? " on" : "") + '" data-act="watched" data-id="' + f.id + '" aria-pressed="' + (st === "watched") + '">' +
            (st === "watched" ? "✓ Seen it" : "Seen it") + "</button>" +
          '<button type="button" class="act fav' + (fav ? " on" : "") + '" data-act="fav" data-id="' + f.id +
            '" aria-label="' + (fav ? "Remove " : "Add ") + esc(f.title) + ' ' + (fav ? "from" : "to") +
            ' favourites" aria-pressed="' + fav + '">♥</button>' +
        "</div>" +
      "</div></article>";
  }

  function render() {
    var list = visibleFilms();
    grid.innerHTML = list.map(cardHTML).join("");
    requestAnimationFrame(function () {
      grid.querySelectorAll(".movie").forEach(function (el) { el.classList.add("in"); });
    });
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    if (!list.length) {
      var msgs = {
        want: ["Your watchlist is empty", "Tap “+ Watchlist” on any film in Discover and it will wait for you here, ticket in hand."],
        watched: ["Nothing watched yet", "Mark a film “Seen it”, give it stars, and your taste profile starts below."],
        fav: ["No favourites yet", "Tap the ♥ on a film you love and it gets a permanent seat here."],
        all: ["Nothing on this reel", "No film matches that combination. Loosen a filter or clear the search."]
      };
      var m = msgs[tab] || msgs.all;
      $("emptyTitle").textContent = m[0];
      $("emptyText").textContent = m[1];
    }
    var total = allFilms().length;
    $("resultLine").textContent = "Showing " + list.length + " of " + total + " films" +
      (genre !== "All" ? " · " + genre : "") + (mood !== "All" ? " · mood: " + mood : "") +
      (query ? " · “" + query + "”" : "");
    updateStats(); updateInsights();
  }

  $("emptyReset").addEventListener("click", function () {
    tab = "all"; genre = "All"; mood = "All"; query = "";
    $("searchInput").value = ""; $("clearSearch").hidden = true;
    document.querySelectorAll(".tab").forEach(function (x) {
      var on = x.getAttribute("data-tab") === "all";
      x.classList.toggle("active", on); x.setAttribute("aria-selected", on ? "true" : "false");
    });
    buildChips(); render();
  });

  /* ---------- actions ---------- */
  function setStatus(id, st) {
    var f = film(id);
    if (state.status[id] === st) { delete state.status[id]; toast("Removed “" + f.title + "” from your lists"); }
    else {
      state.status[id] = st;
      toast(st === "want" ? "🎟 “" + f.title + "” added to your watchlist"
                          : "✓ “" + f.title + "” marked watched — rate it with the stars");
    }
    save(); render(); if (openId === id) fillDetail(f);
  }
  function toggleFav(id) {
    var i = state.favs.indexOf(id), f = film(id);
    if (i >= 0) { state.favs.splice(i, 1); toast("Removed “" + f.title + "” from favourites"); }
    else { state.favs.push(id); toast("♥ “" + f.title + "” is a favourite now"); }
    save(); render(); if (openId === id) fillDetail(f);
  }
  function setRating(id, r) {
    var f = film(id);
    if (state.ratings[id] === r) { delete state.ratings[id]; toast("Rating cleared for “" + f.title + "”"); }
    else {
      state.ratings[id] = r;
      if (!state.status[id]) state.status[id] = "watched";
      toast("★".repeat(r) + " for “" + f.title + "”");
    }
    save(); render(); if (openId === id) fillDetail(f);
  }
  grid.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { openDetail(open.getAttribute("data-open")); return; }
    var rate = e.target.closest("[data-rate]");
    if (rate) { setRating(rate.getAttribute("data-id"), +rate.getAttribute("data-rate")); return; }
    var act = e.target.closest("[data-act]");
    if (!act) return;
    var id = act.getAttribute("data-id"), a = act.getAttribute("data-act");
    if (a === "fav") toggleFav(id); else setStatus(id, a);
  });

  /* ---------- stats + insights ---------- */
  function countUp(el, target, decimals) {
    var from = parseFloat(el.getAttribute("data-v") || "0");
    el.setAttribute("data-v", target);
    if (reduced || from === target) { el.textContent = target.toFixed(decimals); return; }
    var start = null, dur = 700;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = (from + (target - from) * e).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function updateStats() {
    var want = 0, watched = 0, mins = 0, rSum = 0, rCount = 0;
    allFilms().forEach(function (f) {
      if (state.status[f.id] === "want") want++;
      if (state.status[f.id] === "watched") { watched++; mins += f.runtime || 0; }
      if (state.ratings[f.id]) { rSum += state.ratings[f.id]; rCount++; }
    });
    countUp(document.querySelector('[data-stat="want"]'), want, 0);
    countUp(document.querySelector('[data-stat="watched"]'), watched, 0);
    countUp(document.querySelector('[data-stat="hours"]'), Math.round(mins / 6) / 10, 1);
    var avg = document.querySelector('[data-stat="avg"]');
    if (rCount) countUp(avg, Math.round(rSum / rCount * 10) / 10, 1);
    else { avg.textContent = "—"; avg.setAttribute("data-v", "0"); }
    $("wantPill").textContent = want;
    $("watchedPill").textContent = watched;
  }
  function updateInsights() {
    var counts = {}, max = 0;
    allFilms().forEach(function (f) {
      if (state.status[f.id] === "watched") {
        counts[f.genre] = (counts[f.genre] || 0) + 1;
        max = Math.max(max, counts[f.genre]);
      }
    });
    var genres = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    $("genreBars").innerHTML = genres.length ? genres.map(function (g) {
      return '<div class="bar-row"><span>' + esc(g) + '</span><div class="bar-track">' +
        '<div class="bar-fill" style="width:' + Math.round(counts[g] / max * 100) + '%"></div></div>' +
        "<span>" + counts[g] + "</span></div>";
    }).join("") : '<p class="muted">Mark a film as watched and its genre lands here.</p>';

    var rated = allFilms().filter(function (f) { return state.ratings[f.id]; })
      .sort(function (a, b) { return state.ratings[b.id] - state.ratings[a.id]; }).slice(0, 5);
    $("topRated").innerHTML = rated.length ? rated.map(function (f) {
      return "<li><span>" + esc(f.title) + ' <small class="muted">(' + (f.year || "") + ")</small></span>" +
        '<span class="r">' + "★".repeat(state.ratings[f.id]) + "</span></li>";
    }).join("") : '<li class="muted">No ratings yet — tap ★ on any film you have seen.</li>';
  }
  $("copyListBtn").addEventListener("click", function () {
    var want = allFilms().filter(function (f) { return state.status[f.id] === "want"; });
    var watched = allFilms().filter(function (f) { return state.status[f.id] === "watched"; });
    if (!want.length && !watched.length) { toast("Your lists are empty — add a film first 🎟"); return; }
    var lines = ["🎬 My Movie Watchlist", ""];
    if (want.length) {
      lines.push("To watch:");
      want.forEach(function (f) { lines.push("• " + f.title + " (" + (f.year || "?") + ") — " + fmtRuntime(f.runtime)); });
      lines.push("");
    }
    if (watched.length) {
      lines.push("Watched:");
      watched.forEach(function (f) {
        lines.push("• " + f.title + (state.ratings[f.id] ? " — " + "★".repeat(state.ratings[f.id]) : ""));
      });
    }
    var text = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { toast("Watchlist copied — paste it anywhere 📋"); },
        function () { toast("Copy blocked by the browser"); });
    } else { toast("Clipboard not available in this browser"); }
  });

  /* ---------- tonight picker ---------- */
  var spinning = false;
  $("spinBtn").addEventListener("click", function () {
    if (spinning) return;
    var shortOnly = $("shortOnly").checked, unwatchedOnly = $("unwatchedOnly").checked;
    var pool = allFilms().filter(function (f) { return state.status[f.id] === "want"; });
    var fromList = pool.length > 0;
    if (!fromList) pool = allFilms().slice();
    pool = pool.filter(function (f) {
      if (shortOnly && (f.runtime || 9999) >= 120) return false;
      if (unwatchedOnly && state.status[f.id] === "watched") return false;
      return true;
    });
    var screen = $("pickerScreen");
    if (!pool.length) {
      $("pickerTitle").textContent = "No film fits those rules";
      $("pickerMeta").textContent = "Loosen a checkbox, or add something shorter to your watchlist.";
      return;
    }
    var pick = pool[Math.floor(Math.random() * pool.length)];
    function settle() {
      spinning = false;
      screen.classList.remove("spinning"); screen.classList.add("pop");
      $("pickerTitle").textContent = pick.title;
      $("pickerMeta").textContent = (pick.year || "") + " · " + pick.genre + " · " +
        fmtRuntime(pick.runtime) + (fromList ? " · from your watchlist" : " · from the catalogue") +
        " — tap the title card below to open it.";
      $("spinBtn").disabled = false; $("spinBtn").textContent = "🎲 Re-roll (we won’t tell)";
      setTimeout(function () { screen.classList.remove("pop"); }, 600);
      screen.style.cursor = "pointer";
      screen.onclick = function () { openDetail(pick.id); };
    }
    if (reduced) { settle(); return; }
    spinning = true;
    $("spinBtn").disabled = true; $("spinBtn").textContent = "Projector warming up…";
    screen.classList.add("spinning");
    var ticks = 0, total = 16;
    var iv = setInterval(function () {
      var f = pool[Math.floor(Math.random() * pool.length)];
      $("pickerTitle").textContent = f.title;
      $("pickerMeta").textContent = f.genre + " · " + fmtRuntime(f.runtime);
      ticks++;
      if (ticks >= total) { clearInterval(iv); settle(); }
    }, 85);
  });

  /* ---------- detail sheet ---------- */
  function fillDetail(f) {
    var st = state.status[f.id], fav = state.favs.indexOf(f.id) >= 0;
    $("detailBody").innerHTML =
      '<div class="detail-poster" style="background:linear-gradient(150deg,' + f.c[0] + "," + f.c[1] + ')">' +
        '<span class="p-genre">' + esc(f.genre) + " · " + esc(f.lang) + "</span>" +
        '<h2 id="detailTitle">' + esc(f.title) + "</h2>" +
        "<span>" + (f.year || "") + " · dir. " + esc(f.director || "—") + "</span></div>" +
      "<p>" + esc(f.synopsis || "No synopsis — this one is yours.") + "</p>" +
      '<div class="detail-grid">' +
        "<div><b>" + fmtRuntime(f.runtime) + "</b><span>runtime</span></div>" +
        "<div><b>" + esc((f.moods || []).join(", ") || "—") + "</b><span>mood</span></div>" +
        "<div><b>" + (st === "watched" ? "Watched" : st === "want" ? "On your list" : "Not listed") + "</b><span>status</span></div>" +
      "</div>" +
      starsHTML(f) +
      '<label>Your note<textarea class="note-area" id="detailNote" rows="2" maxlength="240" ' +
        'placeholder="Who recommended it? What did you think?">' + esc(state.notes[f.id] || "") + "</textarea></label>" +
      '<div class="detail-actions">' +
        '<button type="button" class="act want' + (st === "want" ? " on" : "") + '" data-dact="want">' +
          (st === "want" ? "🎟 Listed" : "+ Watchlist") + "</button>" +
        '<button type="button" class="act watched' + (st === "watched" ? " on" : "") + '" data-dact="watched">' +
          (st === "watched" ? "✓ Seen it" : "Seen it") + "</button>" +
        '<button type="button" class="act fav' + (fav ? " on" : "") + '" data-dact="fav" aria-label="Toggle favourite">♥</button>' +
      "</div>" +
      (f.custom ? '<p style="margin-top:16px"><button type="button" class="link-btn" data-dact="delete">Delete this film</button></p>' : "");

    $("detailBody").querySelectorAll("[data-rate]").forEach(function (b) {
      b.addEventListener("click", function () { setRating(f.id, +b.getAttribute("data-rate")); });
    });
    $("detailBody").querySelectorAll("[data-dact]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-dact");
        if (a === "fav") toggleFav(f.id);
        else if (a === "delete") {
          state.custom = state.custom.filter(function (x) { return x.id !== f.id; });
          delete state.status[f.id]; delete state.ratings[f.id]; delete state.notes[f.id];
          state.favs = state.favs.filter(function (x) { return x !== f.id; });
          save(); closeSheets(); buildChips(); render(); toast("Deleted “" + f.title + "”");
        } else setStatus(f.id, a);
      });
    });
    var note = $("detailNote");
    note.addEventListener("input", function () {
      state.notes[f.id] = note.value; save();
    });
  }
  function showSheet(id) {
    lastFocus = document.activeElement;
    $("sheetBackdrop").hidden = false;
    $(id).hidden = false;
    document.body.style.overflow = "hidden";
    var close = $(id).querySelector(".sheet-close");
    if (close) close.focus();
  }
  function closeSheets() {
    $("sheetBackdrop").hidden = true;
    $("detailSheet").hidden = true;
    $("addSheet").hidden = true;
    openId = null;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openDetail(id) {
    var f = film(id); if (!f) return;
    openId = id; fillDetail(f); showSheet("detailSheet");
  }
  $("detailClose").addEventListener("click", closeSheets);
  $("addClose").addEventListener("click", closeSheets);
  $("sheetBackdrop").addEventListener("click", closeSheets);

  /* ---------- add film ---------- */
  $("openAddBtn").addEventListener("click", function () { showSheet("addSheet"); });
  $("addForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(this);
    var title = String(fd.get("title") || "").trim();
    var err = $("addError");
    if (!title) { err.textContent = "Give the film a title first."; err.hidden = false; return; }
    var dup = allFilms().some(function (f) { return f.title.toLowerCase() === title.toLowerCase(); });
    if (dup) { err.textContent = "“" + title + "” is already in the catalogue — search for it instead."; err.hidden = false; return; }
    err.hidden = true;
    var palettes = [["#8a5a2b","#3d2812"],["#2e6f6a","#12332f"],["#9c2b23","#3d0f0c"],
                    ["#44546a","#171e28"],["#5d7a35","#26331a"],["#7a3b69","#33172c"]];
    var f = {
      id: "custom-" + Date.now().toString(36),
      title: title,
      year: parseInt(fd.get("year"), 10) || null,
      runtime: parseInt(fd.get("runtime"), 10) || null,
      genre: String(fd.get("genre") || "Drama"),
      director: String(fd.get("director") || "").trim() || "—",
      lang: "Yours", moods: ["my pick"],
      synopsis: String(fd.get("note") || "").trim() || "Added by you.",
      c: palettes[state.custom.length % palettes.length],
      custom: true
    };
    state.custom.push(f);
    state.status[f.id] = "want";
    save(); this.reset(); closeSheets(); buildChips(); render();
    toast("🎟 “" + title + "” added to your watchlist");
  });

  $("resetBtn").addEventListener("click", function () {
    if (!window.confirm("Reset everything? Your watchlist, ratings, notes and added films will be cleared from this browser.")) return;
    state = {status:{}, ratings:{}, favs:[], notes:{}, custom:[], theme:state.theme};
    save(); buildChips(); render();
    $("pickerTitle").textContent = "The screen is dark…";
    $("pickerMeta").textContent = "Tap spin and commit. No re-rolls. (Okay, maybe one.)";
    toast("Fresh reel loaded 🎞");
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold: 0.1});
    reveals.forEach(function (el) { io.observe(el); });
  }

  applyTheme();
  buildChips();
  render();
})();
