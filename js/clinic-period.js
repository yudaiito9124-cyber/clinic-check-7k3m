(function () {
  var END = '2027-01-03T16:00:00+09:00';   /* 終了日時（日本時間） */
  function check() {
    if (Date.now() >= Date.parse(END)) document.documentElement.classList.add('clinic-ended');
  }
  check();
  window.addEventListener('pageshow', check);   /* 「戻る」で開き直したとき */
})();
