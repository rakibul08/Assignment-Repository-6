const loadTrees= () => {
   fetch("https://openapi.programming-hero.com/api/categories")
    .then((res)=>res.json())
    .then((json)=>displayTree(json.categories
));
};
 
 let cards=[]
 let total=0;
const displayTree = (trees) =>{
    const loadContainer = document.getElementById("load-container");
    loadContainer.innerHTML = "";
    
    for ( let tree of trees) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button 
        id="Active-btn-${tree.id}"
        class="sohan Active-button" onclick="levelCard(${tree.id})" >${tree.category_name}</button>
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
    <h1 id="" class="font-bold font-title"  onclick="loadDetails(${card.id})">${card.name}</h1>
  <p class="text-[8px]">${card.description}</p>
  
  </div>
  <div class="flex  justify-between gap-10 pt-2  ">
    <h1 class="fruit  " >${card.category} </h1>
    <h2 class="taka">${card.price}</h2>
  </div>
 <div class="pt-2">
   <button class="button " onclick="addCart(this)">Add to Cart</button>
 </div>
</div> 
    `;
    cardContainer.append(cardDiv);
}
} 
function showAlert() {
      alert("${card.category}");
}
        
//     }
CardLoad();

const levelCard=(id)=>{
  const url=`https://openapi.programming-hero.com/api/category/${id}`;
fetch(url)
.then(res=>res.json())
.then(data=>{
  removeActive();
  const clickBtn=document.getElementById(`Active-btn-${id}`);
  clickBtn.classList.add("active");
  displayCard(data.plants)
});
};
// activ 
const removeActive=()=>{
const activeButton=document.querySelectorAll(".Active-button");
// console.log(activeButton);
activeButton.forEach((btn)=>btn.classList.remove("active"));
};
// modal 
const loadDetails=async(id)=>{
  const url=`https://openapi.programming-hero.com/api/plant/${id}`
 
  const res = await fetch(url);
  const details = await res.json();
 displayDetails(details.plants
);
};
const displayDetails=(card)=>{
  console.log(card)
  const detailBox=document.getElementById("modal-container");
   detailBox.innerHTML =`
 
      <h1 class="font-bold text-3xl">${card.name}</h1>
    <img class="drop-image" src="${card.image}" alt="">
    <h2 class="drop-title"><span class="black">Category:</span> ${card.category}</h2>
    
    <p class="drop-title"><span class="black">Price:</span> ${card.price}</p>
    
    <p class="drop-title"><span class="black">Description:</span>
    ${card.description}</p>
 
    
    <div class="modal-action">
      <form method="dialog">
        
        <button class="btn">Close</button>
      </form>
    </div>
   `;
  document.getElementById("my_modal_5").showModal();
}

// Add card 
// document.getElementById("card-container").addEventListener('click',(e)=>{
// console.log(e.target);
// })
const addCart = (btn) => { 
 
const card=btn.parentNode.parentNode;
const treeTitle=card.querySelector(".font-title").innerText;
 const treePrice=card.querySelector(".taka").innerText;
 const foodPriceNum=Number(treePrice);
// console.log(treeTitle,foodPriceNum);
if(cards.find(item=>item.treeTittle==treeTitle)){
  return
} 
const selectItem={
  treeTittle:treeTitle,
  foodPriceNum:foodPriceNum,

} ;
cards.push(selectItem);
total = Number(total) + Number(foodPriceNum)
displayHistory(cards);
displayTotal(total)
};
const displayTotal=(val)=>{
  document.getElementById("cart-Total").innerHTML=val;
};
const displayHistory=(cards)=>{
  const historyContainer=document.getElementById("history-main")
historyContainer.innerHTML="";
for(let item of cards){
  
  const newItem=document.createElement("div");
  newItem.innerHTML=`
  
   <div class="history" onclick="removeCart(this)">
  <div>
    <h4 class="green font-title">${ item. treeTittle}</h4>
    <h4 > <span class="green-price">${ item.foodPriceNum}</span>x1</h4>
  </div>
  <div>
   <button class=""><i class="fa-solid fa-xmark"></i></button>
    
</div>
</div>
  `;
  historyContainer.append(newItem);
}
}; 
const removeCart=(btn)=>{
  
 const item=btn.parentNode;
 const treeTitle=item.querySelector(".font-title").innerText;
 const foodPriceNum=Number(item.querySelector(".green-price").innerText);
 console.log(item.querySelector(".green"))
 cards=cards.filter(item=>item.treeTittle !=treeTitle);
 total = (total)-(foodPriceNum)
 
 displayHistory( cards);
displayTotal(total);
};

// 16 minite    
