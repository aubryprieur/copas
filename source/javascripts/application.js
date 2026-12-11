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
