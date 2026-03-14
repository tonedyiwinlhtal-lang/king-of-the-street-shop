const db=firebase.firestore()

const productsDiv=document.getElementById("products")

function loadProducts(){

db.collection("products").get().then(snap=>{

snap.forEach(doc=>{

let p=doc.data()

productsDiv.innerHTML+=`
<div class="card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>${p.price} MMK</p>
<button class="buy" onclick="buy('${doc.id}')">BUY</button>
</div>
`

})

})

}

function buy(id){

let name=prompt("Your Name")
let phone=prompt("Phone Number")
let address=prompt("Address")

db.collection("orders").add({
product:id,
name,
phone,
address,
status:"NEW"
})

fetch("https://api.telegram.org/bot8526807871:AAGuFjDoVdNM04TnzUhxzdEAOG01VOb3j7U/sendMessage",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({

chat_id:"6972208496",

text:`NEW ORDER

Name: ${name}
Phone: ${phone}
Address: ${address}
Product ID: ${id}`

})

})

alert("Order Sent!")

}

loadProducts()