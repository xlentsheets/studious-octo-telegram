/* "Cookie settings" link: reopens the Cookiebot banner so visitors can change their choice. */
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('[data-cookie-settings]');
  if (!link) return;
  e.preventDefault();
  if (window.Cookiebot && typeof window.Cookiebot.renew === 'function') {
    window.Cookiebot.renew();
  } else {
    alert('The cookie settings could not load. If you use an ad or content blocker, try pausing it for this site.');
  }
});
