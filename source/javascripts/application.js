// Application JavaScript
$(document).ready(function(){
  /**
   * Navbar animation object
   */
  var myNavBar = {
    flagAdd: true,
    elements: [],

    init: function (elements) {
      this.elements = elements;
    },

    add: function() {
      if(this.flagAdd) {
        for(var i=0; i < this.elements.length; i++) {
          var elem = document.getElementById(this.elements[i]);
          if(elem) elem.className += " fixed-theme";
        }
        this.flagAdd = false;
      }
    },

    remove: function() {
      for(var i=0; i < this.elements.length; i++) {
        var elem = document.getElementById(this.elements[i]);
        if(elem) {
          elem.className = elem.className.replace(/(?:^|\s)fixed-theme(?!\S)/g, '');
        }
      }
      this.flagAdd = true;
    }
  };

  // Init navbar
  myNavBar.init(["header", "header-container", "brand"]);

  // Scroll management
  function offSetManager(){
    var yOffset = 0;
    var currYOffSet = window.pageYOffset;

    if(yOffset < currYOffSet) {
      myNavBar.add();
    } else if(currYOffSet == yOffset){
      myNavBar.remove();
    }
  }

  window.onscroll = function(e) {
    offSetManager();
  }

  offSetManager();

  // Smooth scrolling
  $("a").on('click', function(event) {
    // uniquement pour les ancres de la page en cours (sinon on laisse le navigateur changer de page)
    var samePage = this.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '');
    if (this.hash !== "" && samePage && $(this.hash).length) {
      event.preventDefault();
      var hash = this.hash;

      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
        window.location.hash = hash;
      });
    }
  });

  // Formation accordions
  $('.clk').on('click', function(){
    $(this).find('i').toggleClass('fa-chevron-right fa-chevron-down');
  });
});

// Apparition au défilement : photos des terrains, des métiers et de l'équipe
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.documentElement.className += ' js-reveal';

  document.addEventListener('DOMContentLoaded', function () {
    var groups = [
      document.querySelectorAll('.grounds-card'),
      document.querySelectorAll('.business-card'),
      document.querySelectorAll('.team-card')
    ];

    // L'observateur surveille un élément « déclencheur » (la colonne parente pour les photos,
    // car le masque clip-path réduit la zone visible de la photo elle-même)
    var observer = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          var target = entries[k].target._revealTarget || entries[k].target;
          target.className += ' is-visible';
          observer.unobserve(entries[k].target);
        }
      }
    }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

    // Titres et paragraphes d'introduction des sections
    var texts = document.querySelectorAll('.grounds-content h2, .grounds-content p, .business-content h2, .business-content p, .team .content h2, .team .content p');
    for (var t = 0; t < texts.length; t++) {
      texts[t].style.transitionDelay = (texts[t].tagName === 'P' ? 0.15 : 0) + 's';
      texts[t].className += ' reveal-text';
      observer.observe(texts[t]);
    }

    for (var g = 0; g < groups.length; g++) {
      for (var i = 0; i < groups[g].length; i++) {
        var el = groups[g][i];
        // décalage en cascade selon la colonne (3 par ligne pour les cartes, 2 pour l'équipe)
        var perRow = (g === 2) ? 2 : 3;
        var delay = ((i % perRow) * 0.12) + 's';
        el.style.transitionDelay = delay;
        el.style.setProperty('--reveal-delay', delay);
        el.className += ' reveal';
        if (g < 2 && el.parentNode) {
          el.parentNode._revealTarget = el;
          observer.observe(el.parentNode);
        } else {
          observer.observe(el);
        }
      }
    }
  });
})();

// Bandeau d'accueil "À la une" : 4 actualités visibles, défilement avec les flèches.
// La liste glisse (translateY) dans une zone de hauteur fixe : la page ne bouge pas.
$(function() {
  var $list = $('.banner-news__list');
  var $nav = $('.banner-news__nav');
  var VISIBLE = 4;
  var $items = $list.children('li');
  var total = $items.length;

  if (!$list.length || total <= VISIBLE) { $nav.hide(); return; }

  var start = 0; // index de la première actualité affichée
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $list.wrap('<div class="banner-news__viewport"></div>').addClass('is-ready');
  var $viewport = $list.parent();
  if (reduce) $list.css('transition', 'none');

  // hauteur de la zone = la plus grande hauteur de 4 actualités consécutives
  function setHeight() {
    var max = 0;
    for (var i = 0; i + VISIBLE <= total; i++) {
      var top = $items.eq(i).position().top;
      var last = $items.eq(i + VISIBLE - 1);
      max = Math.max(max, last.position().top + last.outerHeight() - top);
    }
    $viewport.css('height', max);
  }

  function update() {
    var offset = $items.eq(start).position().top - $items.eq(0).position().top;
    $list.css('transform', 'translateY(' + (-offset) + 'px)');
    $items.attr('aria-hidden', 'true').find('a').attr('tabindex', '-1');
    $items.slice(start, start + VISIBLE).removeAttr('aria-hidden').find('a').removeAttr('tabindex');
    var last = start + VISIBLE;
    $nav.find('.banner-news__count').text((start + 1) + '–' + last + ' / ' + total);
    $nav.find('.banner-news__btn--prev').prop('disabled', start === 0);
    $nav.find('.banner-news__btn--next').prop('disabled', last >= total);
  }

  $nav.find('.banner-news__btn--next').on('click', function() {
    if (start + VISIBLE < total) { start++; update(); }
  });
  $nav.find('.banner-news__btn--prev').on('click', function() {
    if (start > 0) { start--; update(); }
  });

  function layout() { setHeight(); update(); }
  layout();
  $(window).on('resize', layout);
  $(window).on('load', layout); // après chargement des polices
});

// Blocs "Références" (partial _cv-card) : 6 cartes puis bouton "Voir toutes",
// apparition progressive au défilement
$(function() {
  var LIMIT = 6;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('.refs').each(function() {
    var $block = $(this);
    var $cards = $block.find('.ref-card');
    var $btn = $block.find('.refs__btn');

    $cards.slice(LIMIT).addClass('is-hidden');
    $btn.on('click', function() {
      $cards.removeClass('is-hidden');
      $btn.parent().remove();
    });

    if (reduce || !('IntersectionObserver' in window)) return;
    $block.addClass('js-anim');
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (!e.isIntersecting) return;
        var delay = ($cards.index(e.target) % 3) * 110;
        setTimeout(function() { $(e.target).addClass('is-visible'); }, delay);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    $cards.each(function() { io.observe(this); });
  });
});
