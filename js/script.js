let mnuIcon = document.getElementById("menu-icon");
let ham = document.getElementById("ham");
let backG = document.querySelector(".home-page");

mnuIcon.addEventListener("click", () => {
    if(ham.style.display == "block"){
        ham.style.display = "none";
        backG.style.backdropFilter = "blur(0px)";
    }else{
        ham.style.display = "block";
        backG.style.backdropFilter = "blur(50px)";
    }
});