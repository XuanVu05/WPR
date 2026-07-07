/**
 * JS for working with JSON exercise
 */

"use strict";
(function () {
  // Run init when page loads
  window.addEventListener("load", init);

  /**
   * Sets up event listeners
   */
  function init() {
    id("loadDataButton").addEventListener("click", loadData);
  }

  /**
   * Handles loading and displaying JSON data
   */
  function loadData() {
    // JSON object
    const jsonData = {
      items: [
        { name: "Alice", age: 30, country: "USA" },
        { name: "Bob", age: 25, country: "UK" },
        { name: "Charlie", age: 35, country: "Canada" },
      ],
    };

    const container = id("dataContainer");

    // Clear previous content
    container.innerHTML = "";

    let countdown = 3;

    // Show initial countdown
    container.innerHTML = `Loading data in ${countdown} seconds...`;

    // Countdown timer
    let timer = setInterval(function () {
      countdown--;

      if (countdown > 0) {
        container.innerHTML = `Loading data in ${countdown} seconds...`;
      } else {
        clearInterval(timer);

        displayData(jsonData);
      }
    }, 1000);
  }

  /**
   * Displays JSON data
   * @param {object} data
   */
  function displayData(data) {
    const container = id("dataContainer");

    // Clear previous content
    container.innerHTML = "";

    // Loop through JSON items
    data.items.forEach(function (item) {
      let div = gen("div");

      div.classList.add("data-item");

      div.textContent = `Name: ${item.name},
       Age: ${item.age},
       Country: ${item.country}`;

      container.appendChild(div);
    });
  }

  /**
   * Retrieves element by ID
   */
  function id(id) {
    return document.getElementById(id);
  }

  /**
   * Creates element
   */
  function gen(tagName) {
    return document.createElement(tagName);
  }
})();
