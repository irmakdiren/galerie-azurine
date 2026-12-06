/* Galerie Azurine — interactions (menu mobile, filtres, formulaire, confirmation) */
(function () {
  'use strict';

  /* ---------- Menu mobile (bouton « hamburger ») ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu-principal');

  if (toggle && nav) {
    var label = toggle.querySelector('.sr-only');

    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (label) {
        label.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
      }
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    /* Le menu se referme quand le focus clavier le quitte : ouvert, il couvrirait
       le contenu qui reçoit le focus (WCAG 2.4.7) */
    nav.addEventListener('focusout', function (event) {
      var suivant = event.relatedTarget;
      if (nav.classList.contains('is-open') && suivant && !nav.contains(suivant) && suivant !== toggle) {
        setOpen(false);
      }
    });
  }

  /* ---------- Filtres de la collection ---------- */
  var filtres = document.querySelector('.filtres');

  if (filtres) {
    var boutons = filtres.querySelectorAll('.filtre');
    var cartes = document.querySelectorAll('.card[data-artiste]');
    var annonce = document.getElementById('resultat-filtre');

    boutons.forEach(function (bouton) {
      bouton.addEventListener('click', function () {
        var choix = bouton.getAttribute('data-filtre');
        var visibles = 0;

        boutons.forEach(function (b) {
          b.setAttribute('aria-pressed', b === bouton ? 'true' : 'false');
        });

        cartes.forEach(function (carte) {
          var montrer = choix === 'tous' || carte.getAttribute('data-artiste') === choix;
          carte.hidden = !montrer;
          if (montrer) {
            visibles += 1;
          }
        });

        if (annonce) {
          annonce.textContent = visibles + ' œuvre' + (visibles > 1 ? 's' : '') + ' affichée' + (visibles > 1 ? 's' : '');
        }
      });
    });
  }

  /* ---------- Carte OpenStreetMap : focus visible ----------
     Quand le focus entre dans une iframe, le navigateur n'applique pas :focus à l'iframe
     elle-même. On détecte ce passage (la fenêtre perd le focus au profit de l'iframe)
     pour afficher le même contour de focus que sur le reste du site (WCAG 2.4.7). */
  var carte = document.querySelector('.carte-plan');

  if (carte) {
    window.addEventListener('blur', function () {
      window.setTimeout(function () {
        carte.classList.toggle('carte-active', document.activeElement === carte);
      }, 0);
    });
    window.addEventListener('focus', function () {
      carte.classList.remove('carte-active');
    });
  }

  /* ---------- Formulaire d'inscription : messages d'erreur accessibles ----------
     Sans JavaScript, la validation native du navigateur (attribut required) reste active.
     Avec JavaScript, chaque erreur est écrite sous le champ concerné, reliée au champ
     (aria-describedby, aria-invalid) et le focus est placé sur le premier champ à corriger. */
  var formulaire = document.getElementById('inscription');

  if (formulaire) {
    var messages = {
      prenom: 'Indiquez votre prénom.',
      nom: 'Indiquez votre nom.',
      email: 'Indiquez votre adresse e-mail.',
      consentement: 'Cochez cette case pour confirmer votre inscription.'
    };
    var formatEmail = "L'adresse e-mail doit contenir « @ » suivi d'un nom de domaine, par exemple : prenom.nom@exemple.fr.";
    var champs = formulaire.querySelectorAll('input[required]');

    formulaire.setAttribute('novalidate', '');

    var verifier = function (champ) {
      if (champ.type === 'checkbox') {
        return champ.checked ? '' : messages[champ.id];
      }
      if (champ.value.trim() === '') {
        return messages[champ.id];
      }
      if (champ.validity.typeMismatch) {
        return formatEmail;
      }
      return '';
    };

    var afficher = function (champ, texte) {
      var idErreur = 'erreur-' + champ.id;
      var erreur = document.getElementById(idErreur);
      var aide = champ.getAttribute('data-aide') || '';

      if (texte) {
        if (!erreur) {
          erreur = document.createElement('p');
          erreur.className = 'champ-erreur';
          erreur.id = idErreur;
          (champ.type === 'checkbox' ? champ.parentNode : champ).insertAdjacentElement('afterend', erreur);
        }
        erreur.textContent = 'Erreur : ' + texte;
        champ.setAttribute('aria-invalid', 'true');
        champ.setAttribute('aria-describedby', (idErreur + ' ' + aide).trim());
      } else {
        if (erreur) {
          erreur.remove();
        }
        champ.removeAttribute('aria-invalid');
        if (aide) {
          champ.setAttribute('aria-describedby', aide);
        } else {
          champ.removeAttribute('aria-describedby');
        }
      }
    };

    champs.forEach(function (champ) {
      champ.setAttribute('data-aide', champ.getAttribute('aria-describedby') || '');
      /* Correction en direct : le message disparaît dès que le champ est valide */
      champ.addEventListener(champ.type === 'checkbox' ? 'change' : 'input', function () {
        if (champ.getAttribute('aria-invalid') === 'true') {
          afficher(champ, verifier(champ));
        }
      });
    });

    formulaire.addEventListener('submit', function (event) {
      var premier = null;

      champs.forEach(function (champ) {
        var texte = verifier(champ);
        afficher(champ, texte);
        if (texte && !premier) {
          premier = champ;
        }
      });

      if (premier) {
        event.preventDefault();
        premier.focus();
      }
    });
  }

  /* ---------- Page de confirmation : prénom saisi dans le formulaire ---------- */
  var cible = document.getElementById('merci-prenom');

  if (cible && window.URLSearchParams) {
    var prenom = new URLSearchParams(window.location.search).get('prenom');
    if (prenom) {
      cible.textContent = ', ' + prenom.trim().slice(0, 40);
    }
  }
}());
