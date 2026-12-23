// 보통은 수정할 필요 없음.
(function () {
  // 예전 주소(/#labor 등)로 들어온 사람을 새 페이지로 보냄
  var old = { research: '/research/', about: '/', monetary: '/research/#questions', labor: '/research/',
    micro: '/notes/micro/', macro: '/notes/macro/', econometrics: '/notes/econometrics/', toolkit: '/notes/#toolkit' };
  var key = location.hash.slice(1);
  if (location.pathname === '/' && old[key]) { location.replace(old[key]); return; }
})();
