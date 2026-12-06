/* OMD site: header, mega menu, drawer, reveals, the world map's tethers and
   the showreel. No dependencies. */
(function(){
  "use strict";
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header shading once the page scrolls ---------- */
  var header = doc.getElementById("header");
  function onScroll(){ header.classList.toggle("is-stuck", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, {passive:true});

  /* ---------- mega menu: hover on a mouse, click on everything ---------- */
  var items = Array.prototype.slice.call(doc.querySelectorAll(".mnav-item"));
  var closeTimer;
  function setOpen(item, open){
    item.classList.toggle("is-open", open);
    item.querySelector(".mnav-top").setAttribute("aria-expanded", open ? "true" : "false");
  }
  function closeAll(except){ items.forEach(function(i){ if(i !== except) setOpen(i, false); }); }

  items.forEach(function(item){
    var btn = item.querySelector(".mnav-top");
    btn.addEventListener("click", function(){
      var open = !item.classList.contains("is-open");
      closeAll(item); setOpen(item, open);
    });
    item.addEventListener("pointerenter", function(e){
      if(e.pointerType !== "mouse") return;
      clearTimeout(closeTimer); closeAll(item); setOpen(item, true);
    });
    item.addEventListener("pointerleave", function(e){
      if(e.pointerType !== "mouse") return;
      closeTimer = setTimeout(function(){ setOpen(item, false); }, 180);
    });
    /* keyboard: leaving the panel with Tab closes it */
    item.addEventListener("focusout", function(e){
      if(!item.contains(e.relatedTarget)) setOpen(item, false);
    });
  });
  doc.addEventListener("click", function(e){ if(!e.target.closest(".mnav-item")) closeAll(); });
  doc.addEventListener("keydown", function(e){
    if(e.key !== "Escape") return;
    var open = doc.querySelector(".mnav-item.is-open");
    if(open){ setOpen(open, false); open.querySelector(".mnav-top").focus(); }
    if(drawer.classList.contains("is-open")) toggleDrawer(false);
  });

  /* ---------- drawer: built from the desktop menu ---------- */
  var drawer = doc.getElementById("drawer");
  var menuBtn = doc.getElementById("menuBtn");
  var dmenu = doc.getElementById("drawerMenu");
  items.forEach(function(item, n){
    var top = item.querySelector(".mnav-top");
    var panel = item.querySelector(".mpanel");
    var sec = doc.createElement("div"); sec.className = "dsec";
    var b = doc.createElement("button");
    b.type = "button"; b.id = "dsec-b" + n;
    b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "dsec-" + n);
    b.innerHTML = top.innerHTML;
    var body = doc.createElement("div");
    body.className = "dsec-body"; body.id = "dsec-" + n;
    body.innerHTML = panel.innerHTML;
    b.addEventListener("click", function(){
      b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "true" ? "false" : "true");
    });
    sec.appendChild(b); sec.appendChild(body); dmenu.appendChild(sec);
  });
  function toggleDrawer(open){
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if(open){ drawer.removeAttribute("inert"); } else { drawer.setAttribute("inert", ""); }
    doc.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function(){ toggleDrawer(!drawer.classList.contains("is-open")); });
  drawer.addEventListener("click", function(e){ if(e.target.closest("a")) toggleDrawer(false); });

  /* ---------- reveals ---------- */
  var rv = doc.querySelectorAll(".rv");
  if(reduce || !("IntersectionObserver" in window)){
    rv.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {rootMargin:"0px 0px -8% 0px"});
    rv.forEach(function(el){ io.observe(el); });
  }

  /* ---------- world map: a line from each card's headshot to its city ---------- */
  var map = doc.getElementById("globeMap");
  var svg = doc.getElementById("tethers");
  if(map && svg){
    var cards = Array.prototype.slice.call(map.querySelectorAll(".fc[data-pin]"));
    var NS = "http://www.w3.org/2000/svg";
    var lines = cards.map(function(){ var l = doc.createElementNS(NS, "line"); svg.appendChild(l); return l; });
    var visible = true, raf = 0;

    function draw(){
      raf = 0;
      if(getComputedStyle(svg).display === "none") return;
      var box = map.getBoundingClientRect();
      cards.forEach(function(card, i){
        var p = card.getAttribute("data-pin").split(",");
        var px = parseFloat(p[0]) / 100 * box.width, py = parseFloat(p[1]) / 100 * box.height;
        var a = card.querySelector(".fc-avatar").getBoundingClientRect();
        var ax = a.left + a.width / 2 - box.left, ay = a.top + a.height / 2 - box.top;
        /* start at the rim of the headshot, not its centre */
        var dx = px - ax, dy = py - ay, d = Math.sqrt(dx*dx + dy*dy) || 1, r = a.width / 2 + 4;
        var l = lines[i];
        l.setAttribute("x1", (ax + dx / d * r).toFixed(1)); l.setAttribute("y1", (ay + dy / d * r).toFixed(1));
        l.setAttribute("x2", px.toFixed(1)); l.setAttribute("y2", py.toFixed(1));
      });
      /* the cards float, so follow them while the map is on screen */
      if(visible && !reduce) raf = requestAnimationFrame(draw);
    }
    function kick(){ if(!raf) raf = requestAnimationFrame(draw); }
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(en){ visible = en[0].isIntersecting; if(visible) kick(); }).observe(map);
    }
    window.addEventListener("resize", kick);
    kick();
  }

  /* ---------- showreel: preview loops on screen, film plays in a dialog ---------- */
  var reelBtn = doc.getElementById("reelBtn");
  var dialog = doc.getElementById("reelDialog");
  if(reelBtn && dialog){
    var clip = reelBtn.querySelector("video");
    var film = doc.getElementById("reelVideo");
    if(!reduce && "IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        if(en[0].isIntersecting){ clip.preload = "auto"; var p = clip.play(); if(p && p.catch) p.catch(function(){}); }
        else clip.pause();
      }).observe(clip);
    }
    reelBtn.addEventListener("click", function(){
      if(typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
      var p = film.play(); if(p && p.catch) p.catch(function(){});
    });
    function closeReel(){ film.pause(); if(dialog.open) dialog.close(); }
    doc.getElementById("reelClose").addEventListener("click", closeReel);
    dialog.addEventListener("click", function(e){ if(e.target === dialog) closeReel(); });
    dialog.addEventListener("close", function(){ film.pause(); reelBtn.focus(); });
  }
})();
