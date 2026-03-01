fetch('https://api.jsonbin.io/v3/b/67e492908561e97a50f38e76')
  .then(response => response.json())
  .then(data => {
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const swiper_items_sale= document.getElementById("swiper_items_sale")
    const swiper_electronic= document.getElementById("swiper_electronic")
    const swiper_appliances= document.getElementById("swiper_appliances")
    const swiper_mobiles= document.getElementById("swiper_mobiles")
    
// hot deals
    data.record.forEach(product => {
        if(product.old_price){

            const isInCart = cart.some(cartItem => cartItem.id == product.id)

            const precent_dis=Math.floor((product.old_price-product.price) / product.old_price * 100)
            swiper_items_sale.innerHTML+=`
            
             <div class="swiper-slide product">
                    <span class="sale_present"> %${precent_dis} </span>

                    <div class="img_product">
                       <a href="#" ></a><img src="${product.img}" alt=""></a>
                    </div>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <p class="name_product"><a href="#">${product.name}</a>
                    </p>

                    <div class="price">
                        <p><span>${product.price}$</span></p>
                        <p class="old_price">${product.old_price}$</p>
                    </div>

                    <div class="icons">
                        <span class="add_to_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
                            <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}
                        </span>
                        <span class="icon_product"><i class="fa-regular fa-heart"></i> </span>
                    </div>


                </div>
            
                      
            `


        }
    });
    // electronic
    data.record.forEach(product => {
        if(product.catetory=="electronics"){
            const isInCart = cart.some(cartItem => cartItem.id == product.id)
            var old_price_edit=product.old_price?`<p class="old_price">${product.old_price}$</p>`: ""
             var per_edit=product.old_price?`<span class="sale_present"> %${Math.floor((product.old_price-product.price) / product.old_price * 100)}  </span>`:""
            swiper_electronic.innerHTML+=`
            
            <div class="swiper-slide product">
                   
                    ${per_edit}
                   <div class="img_product">
                      <a href="#" ></a><img src="${product.img}" alt=""></a>
                   </div>

                   <div class="stars">
                       <i class="fa-solid fa-star"></i>
                       <i class="fa-solid fa-star"></i>
                       <i class="fa-solid fa-star"></i>
                       <i class="fa-solid fa-star"></i>
                       <i class="fa-solid fa-star"></i>
                   </div>

                   <p class="name_product"><a href="#">${product.name}</a>
                   </p>

                   <div class="price">
                       <p><span>${product.price}$</span></p>
                        ${old_price_edit}
                   </div>

                   <div class="icons">
                      <span class="add_to_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
                            <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}
                       </span>
                       <span class="icon_product"><i class="fa-regular fa-heart"></i> </span>
                   </div>


               </div>
           
                     
           `

        }
    })
// appliances
data.record.forEach(product => {
    if(product.catetory=="appliances"){
        const isInCart = cart.some(cartItem => cartItem.id == product.id)
        var old_price_edit=product.old_price?`<p class="old_price">${product.old_price}$</p>`: ""
        var per_edit=product.old_price?`<span class="sale_present"> %${Math.floor((product.old_price-product.price) / product.old_price * 100)}  </span>`:""
        swiper_appliances.innerHTML+=`
       
       <div class="swiper-slide product">
              
               ${per_edit}
              <div class="img_product">
                 <a href="#" ></a><img src="${product.img}" alt=""></a>
              </div>

              <div class="stars">
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
              </div>

              <p class="name_product"><a href="#">${product.name}</a>
              </p>

              <div class="price">
                  <p><span>${product.price}$</span></p>
                   ${old_price_edit}
              </div>

              <div class="icons">
                 <span class="add_to_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
                            <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}
                  </span>
                  <span class="icon_product"><i class="fa-regular fa-heart"></i> </span>
              </div>


          </div>
      
                
      `

    }
})

// mobiles
data.record.forEach(product => {
    if(product.catetory=="mobiles"){
        const isInCart = cart.some(cartItem => cartItem.id == product.id)
        var old_price_edit=product.old_price?`<p class="old_price">${product.old_price}$</p>`: ""
        var per_edit=product.old_price?`<span class="sale_present"> %${Math.floor((product.old_price-product.price) / product.old_price * 100)}  </span>`:""
        swiper_mobiles.innerHTML+=`
       
       <div class="swiper-slide product">
              
               ${per_edit}
              <div class="img_product">
                 <a href="#" ></a><img src="${product.img}" alt=""></a>
              </div>

              <div class="stars">
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
              </div>

              <p class="name_product"><a href="#">${product.name}</a>
              </p>

              <div class="price">
                  <p><span>${product.price}$</span></p>
                   ${old_price_edit}
              </div>

              <div class="icons">
                  <span class="add_to_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
                            <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}
                  </span>
                  <span class="icon_product"><i class="fa-regular fa-heart"></i> </span>
              </div>


          </div>
      
                
      `


    }
})





})