let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginBtn = document.querySelector("#sign_in")

let get_email = localStorage.getItem("email")
let get_password = localStorage.getItem("password")

loginBtn.addEventListener ("click" , function(e){
    e.preventDefault()
    if (email.value==="" || password.value===""){
        alert("please fill data ")
    } else {
        if ( (get_email && get_email.trim() === email.value.trim() && get_password && get_password === password.value )  )
        {
            setTimeout ( () => {
                window.location = "index.html"
            } , 1500)
        } else {
            console.log("email or password is wrong ")
        }
    }
})