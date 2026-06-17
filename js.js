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
