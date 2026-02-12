let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let streakData = JSON.parse(localStorage.getItem("streakData") || "{}");
let currentEnergy = null;

/* AUTH */
function signup(){
localStorage.setItem("user_"+username.value,password.value);
authMsg.innerText="Signup successful!";
}

function login(){
let stored=localStorage.getItem("user_"+username.value);
if(stored===password.value){
authPage.classList.add("hidden");
appPage.classList.remove("hidden");
render();
updateStreak();
updateInsights();
}
}

function logout(){location.reload();}
function openAnalytics(){window.location.href="analytics.html";}
function goBack(){window.location.href="index.html";}

/* ENERGY */
function setEnergy(level){
currentEnergy=level;
updateSuggestion();
}

/* ADD TASK */
function addTask(){
let text=taskInput.value.trim();
let energy=taskEnergy.value;
if(!text)return;

tasks.push({
id:Date.now(),
text,
energy,
done:false,
date:new Date().toDateString()
});

save();
render();
taskInput.value="";
}

/* TOGGLE */
function toggle(id){
tasks=tasks.map(t=>t.id===id?{...t,done:!t.done}:t);

let today=new Date().toDateString();
let completedToday=tasks.filter(t=>t.done && t.date===today);

if(completedToday.length>0){
streakData[today]=true;
}

save();
render();
updateStreak();
updateInsights();
}

/* DELETE */
function del(id){
tasks=tasks.filter(t=>t.id!==id);
save();
render();
}

/* RENDER */
function render(){
if(!taskList)return;
taskList.innerHTML="";
tasks.forEach(t=>{
let div=document.createElement("div");
div.className="task "+(t.done?"complete":"");
div.innerHTML=`
<div>
<input type="checkbox" ${t.done?"checked":""}
onclick="toggle(${t.id})">
<span>${t.text} (${t.energy})</span>
</div>
<span onclick="del(${t.id})">🗑</span>
`;
taskList.appendChild(div);
});
updateSuggestion();
}

/* SUGGESTION */
function updateSuggestion(){
if(!suggestionBox)return;
if(!currentEnergy){
suggestionBox.innerText="Select energy to get suggestion";
return;
}
let task=tasks.find(t=>!t.done && t.energy===currentEnergy);
suggestionBox.innerText=task?
"✨ Suggested: "+task.text:
"No matching tasks";
}

/* STREAK */
function updateStreak(){
let days=Object.keys(streakData).length;
streakCount.innerText=days;
localStorage.setItem("streakData",JSON.stringify(streakData));
}

/* INSIGHTS */
function updateInsights(){
let total=tasks.length;
let completed=tasks.filter(t=>t.done).length;
let low=tasks.filter(t=>t.energy==="low").length;
let high=tasks.filter(t=>t.energy==="high").length;

insight1.innerText=
"Completion Rate: "+(total?Math.round((completed/total)*100):0)+"%";

insight2.innerText=
"You prefer "+(low>high?"Low":"High")+" energy tasks more.";
}

/* ANALYTICS */
function updateAnalytics(){
let total=tasks.length;
let completed=tasks.filter(t=>t.done).length;
let pending=total-completed;

if(totalTasks) totalTasks.innerText=total;
if(completedTasks) completedTasks.innerText=completed;
if(pendingTasks) pendingTasks.innerText=pending;
}

/* SAVE */
function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}
