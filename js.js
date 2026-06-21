function menu()
{
    if(document.querySelector(".links").style.left=="-100%")
    {
    let links = document.querySelector(".links");
links.style.display = "flex";
    links.style.left = "0";
 document.querySelector(".close-btn").style.display="block"
    }
    else{
        closeMenu();
    }
}
function closeMenu()
{
        let links = document.querySelector(".links");
        links.style.left="-100%"
    // document.querySelector(".links").style.display="none"
   
}
window.addEventListener("load", function(){
    document.querySelector(".left-landing").classList.add("show");
     document.querySelector(".img").classList.add("show");
    
});
const roles = ["Frontend Developer", "Backend Developer"];
let i = 0;
const el = document.querySelector(".me");

setInterval(() => {
  el.classList.add("flip");

  setTimeout(() => {
    i = (i + 1) % roles.length;
    el.textContent = roles[i];
    el.classList.remove("flip");
  }, 300);

}, 4000);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".reveal").forEach((el) => {
    observer.observe(el);
});