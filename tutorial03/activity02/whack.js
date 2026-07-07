"use strict";
(function () {
  window.addEventListener("load", init);

  function init() {
    let bugs = qsa("#bug-container img");

    for (let i = 0; i < bugs.length; i++) {
      bugs[i].addEventListener("click", whackBug);
    }
  }

  function whackBug() {
    if (this.classList.contains("whacked")) {
      return;
    }

    this.src = "bug-whacked.png";

    this.classList.add("whacked");

    let score = parseInt(id("whack-count").textContent);

    score++;

    id("whack-count").textContent = score;

    if (score === 24) {
      qs("#game p").textContent = "all bugs have been whacked";
    }
  }

  function id(name) {
    return document.getElementById(name);
  }

  function qs(selector) {
    return document.querySelector(selector);
  }

  function qsa(query) {
    return document.querySelectorAll(query);
  }
})();
