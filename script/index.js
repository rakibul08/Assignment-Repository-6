const loadTrees= () => {
   fetch("https://openapi.programming-hero.com/api/categories")
    .then((res)=>res.json())
    .then((json)=>displayTree(json.categories
));
};

const displayTree = (trees) => {
    const loadContainer = document.getElementById("load-container");
    loadContainer.innerHTML = "";
    
    for ( let tree of trees) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `<button  class="sohan" onclick="levelCard(${tree.id})" class="">${tree.category_name}</button>
        `
        ;
        loadContainer.appendChild(btnDiv);
    }
};

loadTrees();



const CardLoad=()=>{
    fetch("https://openapi.programming-hero.com/api/plants")
    .then(res=>res.json())
    .then((json)=>displayCard(json.plants
));
}
const displayCard=(cards)=>{
     const cardContainer=document.getElementById("card-container")
cardContainer.innerHTML="";
for(let card of cards){
    const cardDiv=document.createElement("div")
     
  cardDiv.innerHTML=`
    
    <div class="card-contain ">
  <img class="card-image " src="${card.image}" alt="">
  <div class="pt-2">
    <h1 class="font-bold">${card.name}</h1>
  <p class="text-[8px]">${card.description}</p>
  
  </div>
  <div class="flex  justify-between gap-10 pt-2  ">
    <h1 class="fruit ">${card.category} </h1>
    <h2 class="taka">${card.price}</h2>
  </div>
 <div class="pt-2">
   <button class="button" onclick="showAlert()">Add to Cart</button>
 </div>
</div> 
    `;
    cardContainer.append(cardDiv);
}
} 
function showAlert() {
      alert("added tree");
    }
CardLoad();

const levelCard=(id)=>{
  const url=`https://openapi.programming-hero.com/api/category/${id}`;
fetch(url)
.then(res=>res.json())
.then(data=>displayCard(data.plants))
}
