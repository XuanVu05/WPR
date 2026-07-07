// Tạo mảng chứa ảnh

let cards = [
  "images/9.png",
  "images/7.jpg",
  "images/10.jpg",
  "images/K.jpg",
  "images/Q.jpg",
];

// Lấy cardBoard từ HTML

let board = document.getElementById("cardBoard");

// Biến lưu lá bài đang được chọn

let selectedCard = null;

for (let i = 0; i < cards.length; i++) {
  // tạo img

  let img = document.createElement("img");

  // gán đường dẫn ảnh

  img.src = cards[i];

  // thêm class

  img.classList.add("card");

  // sự kiện click

  img.addEventListener("click", function () {
    // Nếu có lá bài được chọn trước đó

    if (selectedCard != null) {
      selectedCard.classList.remove("selected");
    }

    // Phóng to lá bài mới

    img.classList.add("selected");

    selectedCard = img;
  });

  // thêm vào bảng

  board.appendChild(img);
}
