import home from "./home.js";
import login, { loginhandle } from "./login.js";
import register, { bindhandle } from "./register.js";

let navbar=()=>{
    return ` 
    <div><a href="login">Login</a>
    <a href="register">Register</a></div>
    <div><input type="search"/></div>
    ` 
}

export let bindhandlerNav=()=>{
    let allanchors=document.querySelectorAll("a");
    let pages={
        '/login':[login,loginhandle],
        '/register':[register,bindhandle],
        '/home':[home]
    }
    function pageloader(e){
        e.preventDefault();
        console.log(e.target.pathname);
        history.pushState(null,"",`${e.target.pathname}`);
        let path=window.location.pathname
        root.innerHTML=pages[path][0]()
        if(pages[path][1]){
            pages[path][1]()
        }
    }
    allanchors.forEach((a)=>{
        a.addEventListener("click",pageloader)
    })
    window.addEventListener("popstate",(e)=>{
        let path=window.location.pathname
        if(path=='/project.html'){
            root.innerHTML=''
        }
        else{
            root.innerHTML=pages[path][0]()
        }
    })
    
}

export default navbar