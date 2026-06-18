let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function save(){
localStorage.setItem("tasks", JSON.stringify(tasks));
render();
}

function addTask(){
let input=document.getElementById("taskInput");
if(input.value.trim()){
tasks.push({text:input.value, completed:false});
input.value="";
save();
}
}

function toggleTask(i){
tasks[i].completed=!tasks[i].completed;
save();
}

function deleteTask(i){
tasks.splice(i,1);
save();
}

function filterTasks(type){
currentFilter=type;
render();
}

function render(){
let list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,i)=>{
if(currentFilter==="active" && task.completed) return;
if(currentFilter==="completed" && !task.completed) return;

let li=document.createElement("li");
li.innerHTML=`
<span class="${task.completed?'completed':''}" onclick="toggleTask(${i})">
${task.text}
</span>
<button onclick="deleteTask(${i})">Delete</button>`;
list.appendChild(li);
});
}

render();
