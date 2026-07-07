"use strict";

(function () {
  window.addEventListener("load", init);

  // Biến toàn cục

  let timer = null;

  let currentTime = 0;

  function init() {
    id("stopwatch").addEventListener("click", startPause);

    id("reset").addEventListener("click", resetTime);
  }

  /*
Start/Pause stopwatch
*/

  function startPause() {
    // Nếu chưa chạy

    if (timer === null) {
      timer = setInterval(function () {
        currentTime++;

        console.log(currentTime + " seconds");
      }, 1000);
    }

    // Nếu đang chạy
    else {
      clearInterval(timer);

      timer = null;
    }
  }

  /*
Reset stopwatch
*/

  function resetTime() {
    currentTime = 0;
  }

  function id(name) {
    return document.getElementById(name);
  }
})();
