/**
 * Nébula Casa Editorial — tienda internacional ES
 * Sticky CTA + reveal + checkout placeholders
 */
(function () {
  "use strict";

  var checkouts = window.NEBULA_CHECKOUT_ES || {};
  var PLACEHOLDER = "#pega-tu-link-de-checkout";

  document.querySelectorAll("a[data-product]").forEach(function (link) {
    var key = link.getAttribute("data-product");
    var url = checkouts[key];
    if (url && url.indexOf("#pega-") !== 0 && url.indexOf("http") === 0) {
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
    } else if (!link.getAttribute("href") || link.getAttribute("href").indexOf("#pega-") === 0) {
      link.setAttribute("href", url || PLACEHOLDER);
    }
  });

  var sticky = document.querySelector("[data-sticky-cta]");
  var hero = document.querySelector(".hero");

  if (sticky && hero) {
    document.body.classList.add("has-sticky-cta");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sticky.classList.remove("is-visible");
          } else {
            sticky.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(hero);
  }

  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }
})();
