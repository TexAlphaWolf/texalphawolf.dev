// Solo sulla home italiana: se il visitatore aveva scelto inglese o tedesco, lo porta alla sua versione.
(function () {
  try {
    var l = window.localStorage.getItem('tex-lang');
    if (l === 'en' || l === 'de') window.location.replace('/' + l + '/' + window.location.hash);
  } catch (e) { /* storage non disponibile */ }
})();
