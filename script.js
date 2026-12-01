const gift = document.querySelector(".gift");
gift.addEventListener("click", function() {
  gift.classList.toggle("open");
  if
(gift.classList.contains("open"))
{
  console.log("Подарок открыт!"); }
  else {
    console.log("Подарок закрыт!"); }
});
