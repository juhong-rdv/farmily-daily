/* farmily-daily : 지난 소식 달력 카드 숨김 (2026-12-31, 달력 제거 요청)
   매일 게시되는 페이지와 보관본에는 <div id="cal"> 카드와 이 스크립트 태그가 그대로 들어 있으므로,
   여기서 카드를 통째로 없앱니다. 이 파일을 지우면 빈 카드가 다시 보이니 지우지 마세요.
   달력을 되살리려면 이 파일을 이전 커밋 내용으로 되돌리면 됩니다. */
(function () {
  var el = document.getElementById('cal');
  if (!el) return;
  var card = el.closest('.card') || el;
  card.parentNode.removeChild(card);
})();
