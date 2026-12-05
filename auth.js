/* Login, teacher registration and session helpers */
let ccSelectedRole = "student";
document.addEventListener("DOMContentLoaded",()=>{
  ccSeed();
  document.querySelectorAll(".portal-tab").forEach(btn=>btn.addEventListener("click",()=>{
    ccSelectedRole=btn.dataset.role;
    document.querySelectorAll(".portal-tab").forEach(x=>x.classList.toggle("active",x===btn));
    const label=document.getElementById("identityLabel"); if(label) label.textContent=ccSelectedRole==="student"?"Student ID or email":"Teacher ID or email";
  }));
  const login=document.getElementById("loginForm");
  if(login) login.addEventListener("submit",e=>{
    e.preventDefault();const identity=document.getElementById("identity").value.trim().toLowerCase(),password=document.getElementById("password").value;
    const d=ccGet();const user=d.users.find(u=>u.role===ccSelectedRole&&(u.id.toLowerCase()===identity||u.email.toLowerCase()===identity)&&u.password===password);
    const msg=document.getElementById("loginMessage");
    if(!user){msg.textContent="Account not found. Check your portal, ID/email and password.";msg.className="form-message error";return;}
    sessionStorage.setItem("ccSession",user.id);location.href=user.role==="student"?"student-dashboard.html":"teacher-dashboard.html";
  });
  const modal=document.getElementById("registerModal");
  const show=document.getElementById("showRegister"); if(show) show.onclick=()=>modal.classList.remove("hidden");
  const close=document.getElementById("closeRegister");if(close)close.onclick=()=>modal.classList.add("hidden");
  const checks=document.getElementById("registerSubjects");
  if(checks) checks.innerHTML=CC_SUBJECTS.map(s=>`<label class="check-option"><input type="checkbox" name="subjects" value="${s}"><span>${s}</span></label>`).join("");
  const reg=document.getElementById("registerForm");
  if(reg) reg.addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(reg),subjects=fd.getAll("subjects").map(name=>({name,available:true,level:fd.get("level")||"All levels"}));
    const other=(fd.get("otherSubject")||"").trim();if(other)subjects.push({name:other,available:true,level:fd.get("level")||"All levels"});
    const id=(fd.get("id")||"").trim(),email=(fd.get("email")||"").trim().toLowerCase(),d=ccGet();
    const msg=document.getElementById("registerMessage");
    if(!subjects.length){msg.textContent="Please select at least one subject.";msg.className="form-message error";return;}
    if(d.users.some(u=>u.id.toLowerCase()===id.toLowerCase()||u.email.toLowerCase()===email)){msg.textContent="That Teacher ID or email is already registered.";msg.className="form-message error";return;}
    const user={id,name:fd.get("name").trim(),email,password:fd.get("password"),role:"teacher",department:fd.get("department"),qualification:fd.get("qualification"),experience:fd.get("experience"),level:fd.get("level"),subjects};
    d.users.push(user);ccSave(d);sessionStorage.setItem("ccSession",id);location.href="teacher-dashboard.html";
  });
});
function ccCurrentUser(){const id=sessionStorage.getItem("ccSession");if(!id)return null;return ccGet().users.find(u=>u.id===id)||null;}
function ccRequireRole(role){const user=ccCurrentUser();if(!user||user.role!==role){location.href="index.html";return null;}return user;}
function ccLogout(){sessionStorage.removeItem("ccSession");location.href="index.html";}
