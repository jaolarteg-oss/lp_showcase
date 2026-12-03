/* Keep existing company-section links working after moving that content. */
(() => {
 const moved=new Set(['#equipo','#valores','#proposito','#forma-de-trabajar']);
 if(moved.has(location.hash))location.replace('nosotros.html'+location.hash);
})();
