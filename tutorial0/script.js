// Bước 1: Tóm lấy chiếc nút bấm
let boxBtn = document.getElementById("box-btn");

// Bước 2: Gắn sự kiện click
boxBtn.addEventListener("click", openBox);

// Bước 3: Hàm xử lý
function openBox() {
  let box = document.getElementById("mystery-box");
  console.log("Button clicked");
  // Đổi ảnh thành ngôi sao
  box.src = "star.jpg";
}
