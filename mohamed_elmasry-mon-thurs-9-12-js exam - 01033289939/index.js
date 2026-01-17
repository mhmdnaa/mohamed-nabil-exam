function showPage(id, el) {
  document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  document.querySelectorAll(".menu-item").forEach(m => m.classList.remove("active"));
  el.classList.add("active");
}

const categories = ["beef","chicken","lamb","seafood","pork","vegan","vegetarian","pasta","dessert"];
const countries = ["egypt","canada","china","germany","algeria"];
let data = [];

// build data with different images
categories.forEach(cat => {
  for (let i = 1; i <= 20; i++) {
    data.push({
      name: `${cat} recipe ${i}`,
      country: countries[i % countries.length],
      cat,
      image: `images/${cat}${i}.webp`   // صورة مختلفة لكل recipe
    });
  }
});

const box = document.getElementById("recipes");

function render(arr) {
  box.innerHTML = "";
  arr.forEach(r => {
    box.innerHTML += `
      <div class="col-md-3">
        <div class="card recipe-card">
          <img src="${r.image}">
          <div class="card-body">
            <h6>${r.name}</h6>
            <small>${r.country}</small>
          </div>
        </div>
      </div>
    `;
  });
}

render(data);

// filter by country
document.querySelectorAll(".country").forEach(b => {
  b.onclick = () =>
    render(
      b.dataset.country == "all"
        ? data
        : data.filter(d => d.country == b.dataset.country)
    );
});

// filter by category
document.querySelectorAll(".category").forEach(c => {
  c.onclick = () =>
    render(data.filter(d => d.cat == c.dataset.cat));
});
