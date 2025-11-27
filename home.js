import navbar,{bindhandlerNav} from "./navbar.js";

let home=()=>{
    try {
        (async () => {
            let res=await fetch("http://192.168.0.143:5000/api/auth/filtered-users",{
                headers:{
                    "Authorization":`Bearer ${window.sessionStorage.getItem("token")}`
                }
            })
            let data=await res.json()
            console.log(data); 
            let stringData=data.map((val)=>{
                return`
               <div class="card">
        <div class="firstcard">
            <img src=${val.image} height="130px" width="200px" style="border-radius: 25px 0px;">
            <div style="width:170px;display:grid ;gap:2px">
                <p><span>Name:</span> ${val.name}</p>
                <p><span>Email:</span> ${val.email}</p>
                <p><span>Age:</span> ${val.age}</p>
                <p><span>Gender:</span> ${val.gender}</p></div>

        </div>
        <div class="secondcard">
            <p><span>Job:</span> ${val.job}</p>
            <p><span>EducationQualification:</span>${val.educationQualification}</p>
            <p><span>Religion:</span> ${val.religion}</h3>
            <p><span>Address:</span> ${val.area} ${val.state} ${val.pin}</p>
            <p><span>Hobbies:</span> ${val.hobbies}</p>
            <p><span>Interests:</span> ${val.interests}</p>
        </div>
        <div class="thirdcard">
            <p><span>About:</span> ${val.about}</p>
            <p><span>Family:</span>${val.family}</p>
        </div>
    </div>
                            `
                        }).join();   
                        console.log(stringData);
                        
                      root.innerHTML=`<div class="cardContainer"><div class="nav">${navbar}</div>${stringData}</div>` 

                      let inp=document.querySelector("input")

                      inp.addEventListener("input",(e)=>{
                        let filteredData=data.filter((val)=>val.name.toLowerCase().includes(e.target.value)||val.gender.toLowerCase().includes(e.target.value)||val.zodiacSign.toLowerCase().includes(e.target.value)).map((val)=>{
                            return`
                           <div class="card">
                    <div class="firstcard">
                        <img src=${val.image} height="130px" width="200px" style="border-radius: 25px 0px;">
                        <div style="width:170px;display:grid ;gap:2px">
                            <p><span>Name:</span> ${val.name}</p>
                            <p><span>Email:</span> ${val.email}</p>
                            <p><span>Age:</span> ${val.age}</p>
                            <p><span>Gender:</span> ${val.gender}</p></div>
            
                    </div>
                    <div class="secondcard">
                        <p><span>Job:</span> ${val.job}</p>
                        <p><span>EducationQualification:</span>${val.educationQualification}</p>
                        <p><span>Religion:</span> ${val.religion}</h3>
                        <p><span>Address:</span> ${val.area} ${val.state} ${val.pin}</p>
                        <p><span>Hobbies:</span> ${val.hobbies}</p>
                        <p><span>Interests:</span> ${val.interests}</p>
                    </div>
                    <div class="thirdcard">
                        <p><span>About:</span> ${val.about}</p>
                        <p><span>Family:</span>${val.family}</p>
                    </div>
                </div>
                                        `
                                    }).join();
                      })
                      console.log(stringData);
                       root.innerHTML=`<div class="cardContainer"><div class="nav">${navbar}</div>${filteredData}</div>`

                    })();
    } catch (error) {
    console.log(error);
        alert("something went wrong")
    }
    
}

export default home