// 보통은 수정할 필요 없음.
(function () {
  // 예전 주소(/#labor 등)로 들어온 사람을 새 페이지로 보냄
  var old = { research: '/research/', about: '/', monetary: '/research/#questions', labor: '/research/',
    micro: '/notes/micro/', macro: '/notes/macro/', econometrics: '/notes/econometrics/', toolkit: '/notes/' };
  var key = location.hash.slice(1);
  if (location.pathname === '/' && old[key]) { location.replace(old[key]); return; }

  // Econometrics 목록: 왼쪽 주제를 누르면 그 주제의 글만 표시
  var topics = document.querySelector('.topics');
  if (topics) {
    var show = function () {
      var m = /^#topic-(.+)$/.exec(location.hash), id = m ? m[1] : '';
      if (!topics.querySelector('a[href="#topic-' + id + '"]')) id = '';
      topics.querySelectorAll('a').forEach(function (a) {
        if (a.getAttribute('href') === '#topic-' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      document.querySelectorAll('.entry').forEach(function (e) { e.hidden = !!id && e.dataset.topic !== id; });
    };
    window.addEventListener('hashchange', show);
    show();
  }

  // 글 목차: 본문에 큰 제목(##)이 두 개 이상이면 자동으로 만듦
  var toc = document.querySelector('.toc');
  if (toc) {
    var heads = document.querySelectorAll('.note-body h2[id]');
    if (heads.length > 1) {
      heads.forEach(function (h) {
        var a = document.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent;
        toc.appendChild(a);
      });
      toc.hidden = false;
    }
  }
})();
