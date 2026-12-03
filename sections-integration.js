(() => {
 const products=document.getElementById('productos');
 if(products)window.LogicPodProducts.mount(products,{products:window.LOGICPOD_PRODUCTS,assetBase:'products/assets/'});
 const social=document.getElementById('logicpod-reels');if(social)window.LogicPodInstagram.mount(social);
 const locations=document.getElementById('logicpod-locations');if(locations)window.LogicPodLocations.mount(locations);
})();
