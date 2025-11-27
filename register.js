import login from "./login.js";
import navbar, { bindhandlerNav } from "./navbar.js";
let register=()=>{
    setTimeout(()=>{
        bindhandlerNav()
    })
   return`
   <div class="nav">${navbar()}</div>
   <div class="register">
            <form action="" name="submit">
                <div>
                    <h1>Registration page</h1>
                </div>
                <div>
                    <input type="text" placeholder="Enter name" name="name">
                </div>
                <div>
                    <input type="email" placeholder="Enter email" name="email">
                </div>
                <div>
                    <input type="password" placeholder="Enter password" name="password">
                </div>
                <div>
                    <input type="text" placeholder="Enter Age" name="age">
                </div>
                <div>
                        <div><input type="radio"value="Male" name="gender"><span>Male</span></div>
                        <div><input type="radio" value="Female" name="gender"><span>Female</span></div>
                        <div><input type="radio" value="Other" name="gender"><span>Other</span></div>
                </div>
                <div>
                    <input type="text" placeholder="Enter job details" name="job">
                </div>
                <div>
                    <input type="text" placeholder="Enter Educational Qualification" name="educationQualification">
                </div>
                <div>
                    <select name="zodiacSign">
                        <option value="">Select Zodiac sign</option>
                        <option value="Aries">Aries</option>
                        <option value="Taurus">Taurus</option>
                        <option value="Gemini">Gemini</option>
                        <option value="Cancer">Cancer</option>
                        <option value="Leo">Leo</option>
                        <option value="Virgo">Virgo</option>
                        <option value="Libra">Libra</option>
                        <option value="Scorpio">Scorpio</option>
                        <option value="Sagittarius">Sagittarius</option>
                        <option value="Capricorn">Capricorn</option>
                        <option value="Aquarius">Aquarius</option>
                        <option value="Pisces">pisces</option>
                    </select>
                </div>
                <div>
                    <input type="text" placeholder="Enter religion" name="religion">
                </div>
                <div>
                    <textarea placeholder="Enter bio" name="about"></textarea>
                </div>
                <div>
                    <textarea placeholder="Enter family details" name="family"></textarea>
                </div>
                <div>
                    <input type="text" placeholder="Enter area" name="area">
                </div>
                <div>
                    <input type="text" placeholder="Enter state" name="state">
                </div>
                <div>
                    <input type="text" placeholder="Enter pincode" name="pin">
                </div>
                <div>
                  <div> <label>Hobbies</label></div>
                   <div><input type="checkbox" value="Cricket"name="hobbies"><span>Cricket</span>
                   <input type="checkbox" value="BGMI"name="hobbies"><span>BGMI</span>
                   <input type="checkbox"  value="Music" name="hobbies"><span>Music</span>
                   <input type="checkbox"  value="Football"name="hobbies"><span>Football</span>
                   <input type="checkbox"  value="Webseries"name="hobbies"><span>Webseries</span>
                   <input type="checkbox" value="Anime"name="hobbies"><span>Anime</span>
                   <input type="checkbox" value="Travelling"name="hobbies"><span>Travelling</span>
                   <input type="checkbox" value="Sleeping"name="hobbies"><span>Sleeping</span>
                   <input type="checkbox" value="Movies"name="hobbies"><span>Movies</span>
                </div>
                </div>
                <div>
                    <div> <label>Interests</label></div>
                     <div><input type="checkbox" value="Cricket"name="interests"><span>Cricket</span>
                     <input type="checkbox" value="BGMI"name="interests"><span>BGMI</span>
                     <input type="checkbox"  value="Music" name="interests"><span>Music</span>
                     <input type="checkbox"  value="Football"name="interests"><span>Football</span>
                     <input type="checkbox"  value="Webseries"name="interests"><span>Webseries</span>
                     <input type="checkbox" value="Anime"name="interests"><span>Anime</span>
                     <input type="checkbox" value="Travelling"name="interests"><span>Travelling</span>
                     <input type="checkbox" value="Sleeping"name="interests"><span>Sleeping</span>
                     <input type="checkbox" value="Movies"name="interests"><span>Movies</span>
                  </div>
                  </div>
                  <div>
                    <input type="file" name="image" accept="image/*" required>
                    <img src="" alt="">
                  </div>
                <div>
                    <button>Submit</button>
                </div>
            </form>
        </div>
   `
}
export let bindhandle=()=>{
    let state={
        name:"",
                email:"",
                password:"",
                age:"",
                gender:"",
                job:"",
                educationQualification:"",
                religion:"",
                about:"",
                family:"",
                area:"",
                state:"",
                pin:"",
                image:"",
        hobbies:[],
        interests:[],
        setState(name,value){
            if(name!="interests" && name!="hobbies"){
                this[name]=value;
            }
        },
        setCheckBox(name,value,ischecked){
        ischecked?this[name].push(value):this[name]=this[name].filter((val)=>val!=value);
        }
    }
    let allinputs=document.querySelectorAll("input")
    let select=document.querySelector("select")
    let textareas=document.querySelectorAll("textarea")
    let form=document.querySelector("form")
    let checkbox=document.querySelectorAll("input[type='checkbox']");
    let img=document.querySelector("img")
    let handle=(e)=>{
    let name=e.target.name
    let value=e.target.value
    if(name=="image"){
        let file=e.target.files[0]
        value=file
        let reader=new FileReader()
        reader.onload=function(){
            img.src=reader.result
            img.style.width="100px"
            img.style.height="100px"
        }
        reader.readAsDataURL(value)
    }
    state.setState(name,value)
    }
    let handlecheck=(e)=>{
   let name=e.target.name
   let value=e.target.value
   let ischecked=e.target.checked
    state.setCheckBox(name,value,ischecked)
    }
    allinputs.forEach((inp)=>{
        inp.addEventListener("change",handle)
    })
    select.addEventListener("change",handle)
    textareas.forEach((textarea)=>{
        textarea.addEventListener("change",handle)
    })
    checkbox.forEach((check)=>{
        check.addEventListener("change",handlecheck)
    })
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
    
        let payload={
            name:state.name,
            email:state.email,
            password:state.password,
            age:state.age,
            gender:state.gender,
            job:state.job,
            educationQualification:state.educationQualification,
            religion:state.religion,
            about:state.about,
            family:state.family,
            area:state.area,
            state:state.state,
            pin:state.pin,
            image:state.image,
            hobbies:state.hobbies,
            interests:state.interests
        }
        console.log(payload);
        if(payload.hobbies.length!=5||payload.interests.length!=5){
            alert("exactly 5 hobbies and interests are rquired")
            return;
           }
           
        let formData=new FormData()
        for(let data in payload){
            if(data=="hobbies"||data=="interests"){
                formData.append(data,JSON.stringify(payload[data]))
            }
            else{
                formData.append(data,payload[data])
            }
        };
try {
    (async () => {
        let res=await fetch("http://192.168.0.143:5000/api/auth/register",{
            method:"POST",
            body:formData,
        })
        let data=await res.json()
        console.log(data);     
    })()
} catch (error) {
console.log(error);
    alert("something went wrong")
}
      history.pushState(null,"","/login") 
      root.innerHTML=login();  
    })   
}
export default register