// Kopf und Fuß für die Testversion (gleich auf allen Seiten)
(function(){
  var page = document.body.dataset.page || '';
  var links = [
    ['index.html','Start','start'],
    ['uebermich.html','Über mich','uebermich'],
    ['ergebnisse.html','Ergebnisse','ergebnisse'],
    ['ziele.html','Ziele','ziele'],
    ['gallerie.html','Gallerie','gallerie'],
    ['../rennkalender-2027/modern.html','Rennkalender 2027','kalender']
  ];
  var nav = links.map(function(l){
    return '<a href="'+l[0]+'"'+(l[2]===page?' aria-current="page"':'')+'>'+l[1]+'</a>';
  }).join('');
  var head =
    '<header class="top"><a href="index.html" class="logo-link"><img class="logo" src="../bilder/logos/jb-logo.png" alt="JB Logo"></a><div>' +
      '<h1><a href="index.html">Jannik Blume <span class="num">#177</span></a></h1>' +
      '<div class="sub">Deutscher Motocross-Fahrer für das <a href="https://www.schrems-racing.de/informationen/schrems-fantic-racing-team/" target="_blank" rel="noopener">Schrems Fantic Racing Team</a></div>' +
    '</div></header>' +
    '<nav class="nav" aria-label="Seiten">'+nav+'</nav>';
  var sponsors = [
    ['https://www.schrems-racing.de/','schrems logo mit flagge.png','Schrems Racing Parts'],
    ['https://fantic.com/de-de/index','Fantic Racing logo - white.png','Fantic Racing'],
    ['https://msc-manching.de/','Logo MSC Manching.png','MSC Manching'],
    ['https://www.motul.com/de-DE','Motul_logo.png','Motul'],
    ['https://www.pro-x.com/','prox-racing-parts-logo-vector 2.png','Prox Racing Parts'],
    ['https://www.esjot.com/','Esjot_Sprockets_srg.svg','ESJOT'],
    ['https://www.cross-center.com/en/wheel/pictures-of-cc-wheels/','CC Logo ASH font.avif','Cross-Center'],
    ['https://www.brisk.eu/catalogues/spark-plugs/moto','brisk logo.png','BRISK Zündkerzen'],
    ['https://www.czretezy.cz/?id=sm_hp&lng=de','cz_chains logo1.png','ČZ Ketten'],
    ['https://rrmotors.lv/','RRmotors.svg','RR Motors Moto Veikals']
  ].map(function(s){
    return '<a href="'+s[0]+'" target="_blank" rel="noopener" title="'+s[2]+' – Webseite öffnen"><img src="../bilder/logos/'+encodeURI(s[1])+'" alt="'+s[2]+'"><span class="sp-hint" aria-hidden="true">Webseite öffnen ↗</span></a>';
  }).join('');
  var foot =
    '<footer class="panel">' +
      '<h2><span class="eyebrow">Danke</span>Sponsoren &amp; Unterstützer</h2>' +
      '<div class="sponsor-wrapper">' +
        '<button class="sponsor-arrow" type="button" aria-label="Zurück" data-dir="-1">‹</button>' +
        '<div class="sponsor-container" id="sponsorSlider">'+sponsors+'</div>' +
        '<button class="sponsor-arrow" type="button" aria-label="Weiter" data-dir="1">›</button>' +
      '</div>' +
      '<nav class="socials">' +
        '<a target="_blank" rel="noopener" href="https://www.instagram.com/jannikblume?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==">Instagram</a>' +
        '<a target="_blank" rel="noopener" href="https://www.youtube.com/@jannikblume177">YouTube</a>' +
        '<a href="mailto:jann.blu@web.de">Email</a>' +
        '<a href="gallerie.html">Gallerie</a>' +
      '</nav>' +
    '</footer>' +
    '<div class="foot">Letzte Änderung: 06.12.2026 · © 2026 Jannik Blume</div>';
  document.getElementById('header').innerHTML = head;
  document.getElementById('footer').innerHTML = foot;
  document.querySelectorAll('.sponsor-arrow').forEach(function(b){
    b.addEventListener('click', function(){
      var slider = document.getElementById('sponsorSlider');
      var item = slider.querySelector('a');
      slider.scrollBy({left: Number(b.dataset.dir) * (item.offsetWidth + 6) * 4, behavior: 'smooth'});
    });
  });
})();
