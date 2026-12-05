/* CampusConnect demo data and LocalStorage helpers */
const CC_SUBJECTS = ["Mathematics","Physics","Chemistry","Computer Science","C Programming","Python Programming","Java Programming","Data Structures & Algorithms","Database Management System (DBMS)","Operating Systems","Data Communication & Networking","Artificial Intelligence","Machine Learning","English","Engineering Mechanics","Electronics"];
const CC_KEY = "campusconnect_v1";
function ccSeed() {
  if (localStorage.getItem(CC_KEY)) return;
  const now = new Date().toISOString();
  const users = [
    {id:"STU001",name:"Aarav Sharma",email:"aarav@student.edu",password:"student123",role:"student",department:"Computer Science",semester:"Semester 1"},
    {id:"STU002",name:"Meera Patel",email:"meera@student.edu",password:"student123",role:"student",department:"Computer Science",semester:"Semester 2"},
    {id:"TEA001",name:"Dr. Riya Mehta",email:"riya@campus.edu",password:"teacher123",role:"teacher",department:"Computer Science",qualification:"Ph.D. Computer Science",experience:"8 years",level:"B.Tech, Sem 1–6",subjects:[{name:"Computer Science",available:true,level:"B.Tech, Sem 1–6"},{name:"Python Programming",available:true,level:"B.Tech, Sem 1–4"},{name:"Artificial Intelligence",available:true,level:"B.Tech, Sem 5–8"}],role:"teacher"},
    {id:"TEA002",name:"Prof. Kabir Khan",email:"kabir@campus.edu",password:"teacher123",role:"teacher",department:"Applied Sciences",qualification:"M.Sc. Physics",experience:"6 years",level:"B.Tech, Sem 1–3",subjects:[{name:"Physics",available:true,level:"B.Tech, Sem 1–3"},{name:"Mathematics",available:true,level:"B.Tech, Sem 1–2"},{name:"Engineering Mechanics",available:false,level:"B.Tech, Sem 1"}]},
    {id:"TEA003",name:"Ms. Ananya Rao",email:"ananya@campus.edu",password:"teacher123",role:"teacher",department:"Computer Science",qualification:"M.Tech",experience:"5 years",level:"B.Tech, Sem 1–6",subjects:[{name:"C Programming",available:true,level:"B.Tech, Sem 1"},{name:"Data Structures & Algorithms",available:true,level:"B.Tech, Sem 2–3"},{name:"Database Management System (DBMS)",available:true,level:"B.Tech, Sem 3"}]},
    {id:"TEA004",name:"Dr. Dev Malhotra",email:"dev@campus.edu",password:"teacher123",role:"teacher",department:"Basic Sciences",qualification:"Ph.D. Chemistry",experience:"9 years",level:"B.Tech, Sem 1–2",subjects:[{name:"Chemistry",available:true,level:"B.Tech, Sem 1–2"},{name:"Electronics",available:true,level:"B.Tech, Sem 2"}]}
  ];
  const doubts = [
    {id:"D1001",studentId:"STU001",studentName:"Aarav Sharma",teacherId:"TEA001",subject:"Python Programming",title:"Understanding Python loops",question:"Can you explain the difference between for and while loops with a simple example?",priority:"Normal",status:"Resolved",createdAt:now,replies:[{by:"TEA001",name:"Dr. Riya Mehta",text:"A for loop is useful when you know the sequence or range to iterate over. A while loop repeats as long as its condition remains true.",at:now}],rating:5,feedback:"Clear explanation, thank you!"},
    {id:"D1002",studentId:"STU002",studentName:"Meera Patel",teacherId:"TEA002",subject:"Physics",title:"Newton's second law",question:"How do I apply F = ma in numerical problems?",priority:"High",status:"Pending",createdAt:now,replies:[],rating:null,feedback:""}
  ];
  const data = {users,doubts,notifications:[{id:"N1",userId:"TEA002",text:"New doubt received: Newton's second law",read:false,at:now},{id:"N2",userId:"STU001",text:"Your doubt on Python Programming has been resolved.",read:false,at:now}],announcements:[{id:"A1",teacherId:"TEA001",teacherName:"Dr. Riya Mehta",title:"Python lab support hour",body:"Extra doubt-clearing support is available on Friday, 2:00–3:00 PM.",subject:"Python Programming",at:now}],resources:[{id:"R1",title:"Python fundamentals – quick notes",subject:"Python Programming",type:"PDF notes",url:"https://docs.python.org/3/tutorial/"},{id:"R2",title:"Physics: mechanics revision",subject:"Physics",type:"Study guide",url:"https://openstax.org/subjects/science"}],chats:{},theme:"light"};
  localStorage.setItem(CC_KEY,JSON.stringify(data));
}
function ccGet(){ccSeed();return JSON.parse(localStorage.getItem(CC_KEY));}
function ccSave(d){localStorage.setItem(CC_KEY,JSON.stringify(d));}
function ccUpdate(fn){const d=ccGet();fn(d);ccSave(d);return d;}
function ccId(prefix){return prefix+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase();}
function ccNotify(userId,text){ccUpdate(d=>d.notifications.unshift({id:ccId("N"),userId,text,read:false,at:new Date().toISOString()}));}
function ccDate(value){return new Date(value).toLocaleString([], {dateStyle:"medium",timeStyle:"short"});}
function ccInitials(name){return (name||"?").split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();}
function ccAverage(arr){const nums=arr.filter(x=>typeof x==="number");return nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:0;}
function ccTeacherStats(d,teacherId){const items=d.doubts.filter(x=>x.teacherId===teacherId);return {total:items.length,solved:items.filter(x=>x.status==="Resolved").length,pending:items.filter(x=>x.status!=="Resolved").length,rating:ccAverage(items.map(x=>x.rating).filter(x=>x!==null))};}
function ccReset(){localStorage.removeItem(CC_KEY);ccSeed();location.reload();}
