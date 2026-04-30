import cats from "./cats.js";

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", main);
}

function main() {
  cats();
}
