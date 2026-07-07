const paragraphs = document.querySelectorAll("p");
paragraphs.forEach(function (paragraph) {
  paragraph.textContent = paragraph.textContent.toUpperCase();
});
