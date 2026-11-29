(() => {
  const primaryLanguage = navigator.languages?.[0] || navigator.language;
  if (primaryLanguage && !/^ja(?:-|$)/i.test(primaryLanguage)) {
    document.querySelector('[data-rf-translate-hint]').hidden = false;
  }
})();
