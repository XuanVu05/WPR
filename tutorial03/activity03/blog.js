/**
 * JS for blog post section exercise
 */

"use strict";

(function () {
  window.addEventListener("load", init);

  /**
   * sets up necessary functionality when page loads
   */
  function init() {
    qs("button").addEventListener("click", addEntry);
  }

  /**
   * adds a blog entry to blog page
   */
  function addEntry() {
    // Lấy dữ liệu nhập

    let date = id("date").value;

    let entry = id("entry").value;

    // Tạo article

    let article = gen("article");

    article.classList.add("post");

    // Tạo tiêu đề

    let heading = gen("h3");

    heading.textContent = "Date: " + date;

    // Tạo nội dung

    let paragraph = gen("p");

    paragraph.textContent = "Entry: " + entry;

    // Thêm vào article

    article.appendChild(heading);

    article.appendChild(paragraph);

    // Double click xóa bài

    article.addEventListener("dblclick", function () {
      article.remove();

      // bật lại nút nếu dưới 3 bài

      if (qsa(".post").length < 3) {
        qs("button").disabled = false;
      }
    });

    // thêm bài vào trang

    id("posts").appendChild(article);

    // xóa ô nhập

    id("date").value = "";

    id("entry").value = "";

    // nếu đủ 3 bài thì khóa nút

    if (qsa(".post").length >= 3) {
      qs("button").disabled = true;
    }
  }

  /**
   * Returns element with ID
   */
  function id(id) {
    return document.getElementById(id);
  }

  /**
   * Returns first matching selector
   */
  function qs(selector) {
    return document.querySelector(selector);
  }

  /**
   * Returns all matching selectors
   */
  function qsa(selector) {
    return document.querySelectorAll(selector);
  }

  /**
   * Creates DOM element
   */
  function gen(tagName) {
    return document.createElement(tagName);
  }
})();
