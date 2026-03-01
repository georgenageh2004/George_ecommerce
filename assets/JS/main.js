let category_nav_links = document.querySelector(".category_nav_links");

function open_list(){
    category_nav_links.classList.toggle("active");
}

// nav open 
let ul_class= document.querySelector(".list_link")
console.log(ul_class)
function open_close_nav(){
    ul_class.classList.toggle("active")
}
// /////////////////swiper//////////////////////////
let imgs_swiper=document.querySelectorAll(".imgh")
let next_button=document.querySelector(".next")
let prev_button=document.querySelector(".prev")
// console.log(next_button)
// console.log(prev_button)
next_button.addEventListener("click",() => {
    if(next_button.classList.contains("next")){
        let current;
             for(j=0;j<imgs_swiper.length;j++){
                 if(imgs_swiper[j].classList.contains("imgactive")){
                     current=j;
                     imgs_swiper[j].classList.remove("imgactive")
                 }
             }
             if( current  == imgs_swiper.length - 1){
                current=0;
                
                 imgs_swiper[current].classList.add("imgactive")
             }
             else{
                 imgs_swiper[++current].classList.add("imgactive")
             }
             
    }
    
})
prev_button.addEventListener("click",() => {
    if(prev_button.classList.contains("prev")){
        let current;
             for(j=0;j<imgs_swiper.length;j++){
                 if(imgs_swiper[j].classList.contains("imgactive")){
                     current=j;
                     imgs_swiper[j].classList.remove("imgactive")
                 }
             }
             if( current  == imgs_swiper.length - 1){
                current=0;
                
                 imgs_swiper[current].classList.add("imgactive")
             }
             else{
                 imgs_swiper[++current].classList.add("imgactive")
             }
             
    }
    
})


var cart=document.querySelector(".cart");
function open_close_cart(){
    cart.classList.toggle("active")
}




fetch('https://api.jsonbin.io/v3/b/67e492908561e97a50f38e76')
  .then(response => response.json())
  .then(data => {
    const products = data.record;
    const addButtomCart= document.querySelectorAll(".add_to_cart")
    console.log(addButtomCart)

    addButtomCart.forEach(button =>{
        button.addEventListener("click", (event) => {
            const productId = event.target.getAttribute('data-id')
            const selcetedProduct = products.find(product => product.id == productId)
            

            addToCart(selcetedProduct)


            const allMatchingButtons=document.querySelectorAll(`.add_to_cart[data-id="${productId}"]`);
            allMatchingButtons.forEach(btn => {
                btn.classList.add("active");
                btn.innerHTML=` <i class="fa-solid fa-cart-shopping"></i> Item in cart`

            })



          
        })
    })



})
  function addToCart(product){
    console.log(product)
    let cart = JSON.parse(localStorage.getItem('cart')) || []

    cart.push({... product , quantity: 1})
    localStorage.setItem('cart' , JSON.stringify(cart))
    update()
  }


  function update(){


    cart_element=document.getElementById("item_cart")
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    var cart_count=0
    var total_prices =0;
    var  head_count=0;
    cart_element.innerHTML="";
    cart.forEach((item,index)=>{
         
        cart_count +=item.quantity;

        head_count += item.quantity;
        let price_item = item.price*item.quantity;
         total_prices +=price_item ;

        
        cart_element.innerHTML+=`
        <div class="item_cart">
    <img src="${item.img}">
    <div class="content">
        <h3>${item.name}</h3>
            
            
        <p class="item_price">${item.price*item.quantity}$</p>
        <div class="manage">
            <button class="decrease" data-quant="${index}"><i class="fa-solid fa-minus"></i></button>
            <span class="quantaty">${item.quantity}</span>
            <button class="increase" data-quant="${index}"><i class="fa-solid fa-plus"></i></button>
        </div>
       
    </div>
    <button class="delete" data-inex="${index}" ><i class="fa-solid fa-trash"></i></button>
        </div>

        
        
        `
     })

    

     const cart_item_count = document.querySelector(".count_cart")
     cart_item_count.innerHTML=`${cart_count}`


     const header_icon_count=document.querySelector(".count_item_header")
     header_icon_count.innerHTML=`${head_count}`


    const total_price=document.querySelector(".total")
     total_price.innerHTML=`$ ${total_prices}`

    const increaseButtons = document.querySelectorAll(".increase")
    const decreaseButtons = document.querySelectorAll(".decrease")

    increaseButtons.forEach(button => {
        button.addEventListener("click" , (event) =>{
            const itemIndex = event.target.getAttribute("data-quant")
            increaseQuantity(itemIndex)
        })
    })


    decreaseButtons.forEach(button => {
        button.addEventListener("click" , (event) =>{
            const itemIndex = event.target.getAttribute("data-quant")
            decreaseQuantity(itemIndex)
        })
    })


    
    






    const delteButtons=document.querySelectorAll('.delete')
    delteButtons.forEach(button =>{
        button.addEventListener('click' , (event) =>{
            const itemIndex = event.target.closest('button').getAttribute('data-inex')
            remove(itemIndex)

        })
   
    })



}


   function updateButoonsState(productId){
             const allMatchingButtons=document.querySelectorAll(`.add_to_cart[data-id="${productId}"]`);
            allMatchingButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.innerHTML=` <i class="fa-solid fa-cart-shopping"></i> add to cart`
        })
    }
       
    










    function increaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    cart[index].quantity += 1
    localStorage.setItem('cart' , JSON.stringify(cart))
    update()
    }

    function decreaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart')) || []

    if (cart[index].quantity > 1){
        cart[index].quantity -= 1
    }
 
    localStorage.setItem('cart' , JSON.stringify(cart))
    update()
    }






    update()



   



  function remove(index){
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    const removeitm= cart.splice(index,1)[0];
    localStorage.setItem('cart',JSON.stringify(cart))
    update()
    updateButoonsState(removeitm.id)
    }




   