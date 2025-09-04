let container = document.getElementById("menu");
let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");


function displayData(recipes) {
  let box = ''; 

  for (let i = 0; i < recipes.length; i++) {
    let item = recipes[i];
    let imgSrc = item.image_url || "https://via.placeholder.com/150";
    box += `
      <div class="card">
        <img src="${imgSrc}" alt="${item.title}">
        <h3>${item.title}</h3>
      </div>
    `;
  }

  container.innerHTML += box; 
}

function getFood(query, callback) {
  const myHttp = new XMLHttpRequest();
  myHttp.open('GET', `https://forkify-api.herokuapp.com/api/v2/recipes?search=${query}`);
  myHttp.responseType = 'json';
  myHttp.send();

  myHttp.addEventListener('load', function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      const recipes = myHttp.response.data.recipes;
      if (recipes && recipes.length > 0) {
        callback(recipes.slice(0, 8))
      } else {
        callback([{ title: "No results", image_url: "https://via.placeholder.com/150?text=No+Food" }]);
      }
    } else {
      console.log("API Error: " + myHttp.status);
      callback([{ title: "Error loading", image_url: "https://via.placeholder.com/150?text=Error" }]);
    }
  });

  myHttp.addEventListener('error', function () {
    console.log("Network Error");
    callback([{ title: "Network Error", image_url: "https://via.placeholder.com/150?text=Error" }]);
  });
}


const foods = ["pizza","burger","pasta","chicken","sushi","dessert","steak","seafood"];


let i = 0;
function loadInitialFood() {
  if (i < foods.length) {
    getFood(foods[i], displayData);
    i++;
    setTimeout(loadInitialFood, 1000); 
  }
}
loadInitialFood();


searchBtn.addEventListener("click", function () {
  const query = searchInput.value.trim();
  if (query) {
    container.innerHTML = ""; // نمسح الكروت القديمة
    getFood(query, displayData);
  }
});