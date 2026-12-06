// Places the timeline bars from the data-start and data-end months in index.html,
// and loads the YouTube player only when someone asks for the video.
(function () {
  'use strict';

  // 'YYYY-MM' to a timestamp. Months are inclusive, so an end month counts until the next month starts.
  function monthStart(value, offset) {
    var parts = value.split('-');
    return Date.UTC(Number(parts[0]), Number(parts[1]) - 1 + (offset || 0), 1);
  }

  function plotTimeline(chart) {
    var from = monthStart(chart.dataset.from);
    var to = monthStart(chart.dataset.to, 1);
    var now = Math.min(Math.max(Date.now(), from), to);
    var span = to - from;
    function pos(t) { return ((t - from) / span).toFixed(4); }

    var nowPos = pos(now);
    chart.style.setProperty('--now', nowPos);
    if (nowPos > 0.85) chart.classList.add('late');

    // University terms: labels on the axis and alternate shading behind the bars.
    var stops = [];
    var terms = chart.querySelectorAll('.term');
    terms.forEach(function (term, i) {
      var a = pos(monthStart(term.dataset.start));
      var b = pos(monthStart(term.dataset.end, 1));
      term.style.setProperty('--ts', a);
      term.style.setProperty('--te', b);
      var color = i % 2 ? 'var(--band)' : 'transparent';
      stops.push(color + ' ' + (a * 100) + '% ' + (b * 100) + '%');
    });
    chart.style.setProperty('--bands', 'linear-gradient(to right, ' + stops.join(', ') + ')');

    chart.querySelectorAll('.row').forEach(function (row, i) {
      var start = monthStart(row.dataset.start);
      var end = row.dataset.end === 'present' ? now : monthStart(row.dataset.end, 1);
      row.style.setProperty('--s', pos(start));
      row.style.setProperty('--e', pos(Math.max(start, Math.min(end, to))));
      row.style.setProperty('--i', i);
    });

    chart.classList.add('is-plotted');
  }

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

  document.querySelectorAll('.chart').forEach(plotTimeline);
  document.querySelectorAll('a.play[data-video]').forEach(setUpVideo);
})();
