const button = document.getElementById("solve");

button.addEventListener("click", function () {
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  const c = Number(document.getElementById("c").value);

  const result = document.getElementById("result");

  const delta = b * b - 4 * a * c;

  if (delta > 0) {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);

    const x2 = (-b - Math.sqrt(delta)) / (2 * a);

    result.textContent = "x1 = " + x1.toFixed(2) + " , x2 = " + x2.toFixed(2);
  } else if (delta === 0) {
    const x = -b / (2 * a);

    result.textContent = "Double root: x = " + x.toFixed(2);
  } else {
    result.textContent = "No real roots";
  }
});
