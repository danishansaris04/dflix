// App ke "Android" bridge ka website wala roop
(function () {
  var impl = {
    getTmdbApiKey: function () { return "server"; },
    tmdbGet: function (path, cb) {
      fetch("/api/tmdb?path=" + encodeURIComponent(path)).then(function (r) { return r.text(); })
        .then(function (t) { window[cb](t); }).catch(function () { window[cb]("{}"); });
    },
    getUserName: function () { return localStorage.getItem("name") || "Guest"; },
    saveUserName: function (n) { localStorage.setItem("name", n); },
    getHistory: function () { return "[]"; },
    isBlocked: function () { return false; },
    openEmbedPlayer: function (url) {
      var d = document.createElement("div");
      d.style.cssText = "position:fixed;inset:0;background:#000;z-index:99999;display:flex;flex-direction:column";
      var b = document.createElement("button"); b.textContent = "✕ Band karo"; b.style.padding = "12px";
      b.onclick = function () { d.remove(); };
      var f = document.createElement("iframe"); f.src = url; f.allowFullscreen = true; f.allow = "autoplay; fullscreen; encrypted-media";
      f.style.cssText = "flex:1;border:0;width:100%";
      d.append(b, f); document.body.append(d);
    }
  };
  window.Android = new Proxy(impl, { get: function (t, k) { return t[k] || function () { return ""; }; } });
})();
// Halka rok: right-click aur inspect shortcuts (ye security nahi hai)
document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
document.addEventListener("keydown", function (e) {
  var k = (e.key || "").toLowerCase();
  if (k === "f12" || ((e.ctrlKey || e.metaKey) && (k === "u" || k === "s" || ((e.shiftKey || e.altKey) && "ijc".indexOf(k) > -1)))) e.preventDefault();
});
