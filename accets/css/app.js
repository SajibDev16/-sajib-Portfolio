
let icOns = document.querySelector('.icons');
let navManu = document.querySelector('.navmanu');
let crOss = document.querySelector('.cross');
const maNus = document.querySelectorAll('.manu');
    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".dot");

icOns.addEventListener('click', function(){
navManu.classList.toggle('active')
})
crOss.addEventListener('click',function(){
    navManu.classList.remove('active')
})
window.addEventListener('scroll', () => {
    maNus.forEach(manu => {
        const manuTop = manu.getBoundingClientRect().top;
        if(manuTop < window.innerHeight - 100){
            manu.classList.add("show");
        }
    });
    
});
  window.addEventListener("mousemove",(e)=>{

      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";

      dot.style.left = e.clientX + 15 + "px";
      dot.style.top = e.clientY + 15 + "px";



    });