const togglebtn = document.getElementById('slidebar')

function togglebar(){
    togglebtn.classList.toggle('showslidebar')
}

const header = document.getElementById("main-header");
window.addEventListener("scroll", () =>{
    if(window.scrollY > 10){
        header.classList.add("scrolled")
    }else{
        header.classList.remove("scrolled")
    }
})