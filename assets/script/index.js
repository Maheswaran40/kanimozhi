function signupFun(e){
    e.preventDefault()
    let username = document.getElementById("username").value
    let useremail = document.getElementById("useremail").value
    let userpass = document.getElementById("userpass").value

    console.log(username,useremail,userpass);

    localStorage.setItem("username",username)
    localStorage.setItem("useremail",useremail)
    localStorage.setItem("userpass",userpass)

    window.location.href = "../../index.html"
    
}




function loginFun(e){
    e.preventDefault()

    let useremail = document.getElementById("loginemail").value
    let userpass = document.getElementById("loginpass").value



    let registeredEmail = localStorage.getItem("useremail")
    let registeredPassword = localStorage.getItem("userpass")

    if(useremail == registeredEmail && userpass == registeredPassword){
        alert("login succesfull")
        window.location.href = "./assets/pages/Home.html"
    }
    else{
        alert("email or password is invalid")
    }


    
}



// JSON = javascript object notation 

let products = [
    {id:1,name:"samsung",price:80000,image:"../image/samsung.png"},
    {id:2,name:"vivo",price:120000,image:"../image/vivo.png"},
    {id:3,name:"oppo",price:180000,image:"../image/oppo.png"},
    {id:4,name:"iphone",price:880000,image:"../image/iphone.png"},
]


