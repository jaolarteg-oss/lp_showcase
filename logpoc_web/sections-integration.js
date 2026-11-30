/* Mount the supplied sections; preserve existing navigation and intro target. */
(() => {
 window.LogicPodProducts.mount(document.getElementById('productos'), {
  products: window.LOGICPOD_PRODUCTS,
  assetBase: 'products/assets/'
 });
 window.LogicPodInstagram.mount(document.getElementById('logicpod-reels'));
 window.LogicPodLocations.mount(document.getElementById('logicpod-locations'));
})();
