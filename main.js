window.addEventListener("DOMContentLoaded", main);

function main() {
  renderCats();
}

function renderCats() {
  const catlist = document.getElementById("catlist");
  catlist.innerHTML = null;

  cats.map((cat) => {
    const card = createCatCard(cat);
    catlist.append(card);
  });
}

function createCatCard(cat) {
  const article = document.createElement("article");
  const title = document.createElement("h1");
  const img = document.createElement("img");
  const description = document.createElement("p");
  const age = document.createElement("p");
  const breed = document.createElement("p");
  const a = document.createElement("a");

  img.src = cat.imageUrl;
  img.alt = cat.name;
  description.textContent = `Information: ${cat.description}`;
  age.textContent = `Ålder: ${cat.age}`;
  breed.textContent = `Ras: ${cat.breed}`;
  title.textContent = cat.name;
  a.href = cat.id;

  article.className = "card";
  img.className = "car-image";
  title.className = "card-title";
  description.className = "card-description";

  article.append(a);
  article.appendChild(img);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(age);
  article.appendChild(breed);

  return article;
}
