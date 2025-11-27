import home from "./home.js";
import navbar, { bindhandlerNav } from "./navbar.js";

let login=()=>{
    setTimeout(()=>{
        bindhandlerNav()
    })
    return`
    <div class="nav">${navbar()}</div>
    <div class="login">
        <form action="" name="submit">
           <div>
            <h1> Login page</h1>
           </div>
           <div>
            <input type="email" placeholder="Enter email" name="email">
           </div>
           <div>
            <input type="password" placeholder="Enter password" name="password">
           </div>
           <div>
            <button>Submit</button>
           </div>
        </form>
    </div>
    `
}
export let loginhandle=()=>{
    let state={
        setState(name,value){
            this[name]=value;
        }
    }
    let form=document.querySelector("form")
    let allinputs=document.querySelectorAll("input")
    let handle=(e)=>{
        let{name,value}=e.target;
        state.setState(name,value)
    }
    allinputs.forEach((inp)=>{
        inp.addEventListener("change",handle)
    })
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        let {email,password}=state;
        let payload={email,password};
        console.log(payload);
        try {
                (async () => {
                    let res=await fetch("http://192.168.0.143:5000/api/auth/login",{
                        method:"POST",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify(payload)
                    })
                    let data=await res.json()
                    console.log(data);
                    if(data.token){
                        alert(data.message);
                        window.sessionStorage.setItem("token",`${data.token}`)
                        history.pushState(null,"","/home") 
                        root.innerHTML=home(); 
                    }
                    else{
                       alert(data.message);
                    }
                })();
            } catch (error) {
            console.log(error);
                alert("something went wrong")
            }                                                          
    })
}
export default login