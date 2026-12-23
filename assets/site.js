// 보통은 수정할 필요 없음.
(function () {
  // 예전 주소(/#labor 등)로 들어온 사람을 새 페이지로 보냄
  var old = { research: '/research/', about: '/', monetary: '/research/#questions', labor: '/research/',
    micro: '/notes/#micro', macro: '/notes/#macro', econometrics: '/notes/#econometrics', toolkit: '/notes/#toolkit' };
  var key = location.hash.slice(1);
  if (location.pathname === '/' && old[key]) { location.replace(old[key]); return; }

  // Notebook의 "Concept library" 검색창: ### 제목 하나가 개념 하나
  var start = document.getElementById('concepts');
  if (!start) return;
  var groups = [], group = null;
  for (var el = start.nextElementSibling; el && el.tagName !== 'H2'; el = el.nextElementSibling) {
    if (el.tagName === 'H3') groups.push(group = []);
    if (group) group.push(el);
  }
  var input = document.createElement('input');
  input.type = 'search'; input.className = 'search';
  input.placeholder = 'Search concepts'; input.setAttribute('aria-label', 'Search concepts');
  start.after(input);
  input.addEventListener('input', function () {
    var term = input.value.trim().toLowerCase();
    groups.forEach(function (g) {
      var match = g.some(function (e) { return e.textContent.toLowerCase().includes(term); });
      g.forEach(function (e) { e.hidden = !match; });
    });
  });
})();
