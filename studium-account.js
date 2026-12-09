/* Studium Institute sign-in and saved settings (one account for every studiuminstitute.org app; the Worker and the shared script live in the Lectio
   repository, accounts/). Loaded only on the studiuminstitute.org site itself, so local copies and file:// work as before. */
(function () {
  if (!/(^|\.)studiuminstitute\.org$/.test(location.hostname) || /^study-/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.src = 'https://accounts.studiuminstitute.org/studium-sync.js';
  s.async = true;
  s.dataset.app = 'chant';
  s.dataset.appName = 'Chant';
  s.dataset.prefixes = 'byz.,byzantine-';
  document.head.appendChild(s);
})();
