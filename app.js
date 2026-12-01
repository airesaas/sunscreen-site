(function () {
  var hero = document.getElementById('inicio');
  var persiana = document.getElementById('persiana');
  var sombra = document.getElementById('sombra');
  var luz = document.getElementById('luz');
  var estado = document.getElementById('estado'), detalhe = document.getElementById('detalhe');
  var ponto = document.getElementById('ponto'), selo = document.getElementById('selo');
  var fases = [
    [0, 'Sol direto na sala', 'Janela sem persiana · luz e calor entrando', '#FCC72C'],
    [.08, 'Persiana blackout descendo', 'A luz no piso diminui conforme o tecido fecha', '#F27A1A'],
    [.92, 'Blackout fechado', 'Luz bloqueada · sala escura e mais fresca', '#E2321F']
  ];
  var pct = document.getElementById('pct');
  var regua = document.getElementById('regua');
  var titulos = [].slice.call(document.querySelectorAll('.sc-titulos h1'));
  var alvo = 0, ticking = false;

  function aplicar() {
    ticking = false;
    var p = alvo;
    persiana.style.height = (p * 100) + '%';
    sombra.style.opacity = (p * 0.62).toFixed(3);
    luz.style.opacity = (1 - p).toFixed(3);
    luz.style.transform = 'scaleY(' + (1 - p).toFixed(3) + ')';
    var f = fases.filter(function (x) { return p >= x[0]; }).pop();
    if (estado.textContent !== f[1]) { estado.textContent = f[1]; detalhe.textContent = f[2]; ponto.style.background = f[3]; }
    selo.style.opacity = p > .08 ? 1 : 0;
    pct.textContent = Math.round(p * 100) + '%';
    regua.style.width = (p * 100) + '%';
    titulos.forEach(function (h) {
      h.classList.toggle('fora', !(p >= +h.dataset.de && p < +h.dataset.ate));
    });
  }
  function rolar() {
    var r = hero.getBoundingClientRect();
    var curso = hero.offsetHeight - (window.innerHeight - 76);
    alvo = Math.min(1, Math.max(0, curso > 0 ? (76 - r.top) / curso : 0));
    if (document.hidden) aplicar();
    else if (!ticking) { ticking = true; requestAnimationFrame(aplicar); }
  }
  window.addEventListener('scroll', rolar, { passive: true });
  window.addEventListener('resize', rolar);
  rolar();

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e, i) {
      if (e.isIntersecting) { e.target.style.transitionDelay = (i * 60) + 'ms'; e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
})();
