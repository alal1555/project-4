let user_info = document.querySelector ("#user_info")
let user_details = document.querySelector ("#user")
let links = document.querySelector ("#links")

if (localStorage.getItem("email")){
    links.remove()
    user_info.style.display ="block"
    user_details.innerHTML = "Hello, "+localStorage.getItem("first_name")+" "+localStorage.getItem("last_name")
}else{
    user_info.remove()
}

let log_out_btn = document.querySelector("#logout")
log_out_btn.addEventListener("click", function(){
    localStorage.clear();
    setTimeout(()=>{
        window.location = "login.html"
    } , 1500)
})