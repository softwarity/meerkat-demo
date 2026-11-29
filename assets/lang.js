// English, or French for a reader whose browser speaks it.
(function () {
  var l = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  document.documentElement.lang = /^fr\b/i.test(l) ? 'fr' : 'en';
})();
