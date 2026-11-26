// Count only visits that came from a submitted form
const params = new URLSearchParams(window.location.search);
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

if (params.has("product")) {
  reviewCount += 1;
  localStorage.setItem("reviewCount", reviewCount);
}

document.querySelector("#reviewCount").textContent = reviewCount;

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;
