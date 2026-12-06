// Loads the YouTube player only when someone asks for the demo video.
(function () {
  'use strict';

  function setUpVideo(link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var frame = document.createElement('div');
      frame.className = 'frame';
      var player = document.createElement('iframe');
      player.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&rel=0';
      player.title = link.dataset.title || 'Video';
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen = true;
      frame.appendChild(player);
      link.replaceWith(frame);
      player.focus();
    });
  }

  document.querySelectorAll('a.play[data-video]').forEach(setUpVideo);
})();
