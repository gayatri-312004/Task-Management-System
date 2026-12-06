const API_URL = "http://localhost:8081/tasks";
let tasks = [];
let filteredTasks = [];

const taskForm = document.getElementById("taskForm");
if(taskForm){
taskForm.addEventListener("submit", async(e)=>{
e.preventDefault();
const task = {
title:
document.getElementById("title").value.trim(),
description:
document.getElementById("description").value.trim(),
priority:
document.getElementById("priority").value,
category:
document.getElementById("category").value,
dueDate:
document.getElementById("dueDate").value,
status:"Pending"

};

if(task.title===""){
showToast(
"Task title is required",
"#ef4444"
);
return;
}
try{
showLoader();
const response = await fetch(API_URL,{
method:"POST",
headers:{

"Content-Type":"application/json"

},
body:JSON.stringify(task)

});

if(!response.ok)
throw new Error();

showToast(
"Task Added Successfully"
);

taskForm.reset();

fetchTasksFromBackend();

}

catch(error){

console.log(error);

showToast(
"Unable to save task",
"#ef4444"
);
}

finally{
hideLoader();

}

});

}

async function fetchTasksFromBackend(){

try{

const response = await fetch(API_URL);

tasks = await response.json();

filteredTasks=[...tasks];

displayTasks(tasks);

updateDashboard();

}

catch(error){
console.log(error);

showToast(
"Backend not connected",
"#ef4444"
);

}

}

function displayTasks(taskList){

const container =

document.getElementById("taskContainer")

||

document.getElementById("recentTaskContainer");

if(!container)
return;

container.innerHTML="";

if(taskList.length===0){
container.innerHTML=`

<div class="empty-box">

<i class="fa-solid fa-folder-open"></i>

<h3>No Tasks Found</h3>

</div>

`;

return;

}

taskList.forEach(task=>{


const completed =

task.status &&
task.status.toLowerCase()==="completed";

container.innerHTML += `
<div class="task-item-card">

<div class="task-card-top">

<div>

<h3>
${task.title}
</h3>


<p>
${task.description || ""}
</p>
</div>

<span class="badge ${(task.priority || "low").toLowerCase()}">

${task.priority || "Low"}

</span>

</div>

<div class="task-details">

<span>

<i class="fa-solid fa-folder"></i>

${task.category || "-"}

</span>
<span>

<i class="fa-solid fa-calendar"></i>

${task.dueDate || "-"}

</span>

</div>

<div class="task-card-actions">


<span class="status">

${task.status}

</span>
<div>

<button

class="action-btn btn-complete"

onclick="completeTask(${task.id})"

${completed ? "disabled":""}>

<i class="fa-solid fa-check"></i>
</button>

<button

class="action-btn btn-delete"

onclick="deleteTask(${task.id})">

<i class="fa-solid fa-trash"></i>

</button>


</div>



</div>



</div>



`;


});

}


async function deleteTask(id){


if(!confirm("Delete this task?"))
return;



try{


showLoader();



const response = await fetch(
`${API_URL}/${id}`,
{

method:"DELETE"

}

);



if(!response.ok)
throw new Error();



showToast(
"Task Deleted"
);



fetchTasksFromBackend();



}


catch(error){


console.log(error);


showToast(
"Delete Failed",
"#ef4444"
);



}


finally{


hideLoader();


}


}




async function completeTask(id){



const task =
tasks.find(t=>t.id===id);



if(!task)
return;




const updatedTask = {


title: task.title,


description: task.description,


priority: task.priority,


category: task.category,


dueDate: task.dueDate,


status:"Completed"


};





try{


showLoader();



const response = await fetch(

`${API_URL}/${id}`,

{


method:"PUT",


headers:{


"Content-Type":"application/json"


},


body:JSON.stringify(updatedTask)



}

);





if(!response.ok)
throw new Error();




showToast(
"Task Completed"
);



fetchTasksFromBackend();



}



catch(error){


console.log(error);



showToast(
"Update Failed",
"#ef4444"
);


}



finally{


hideLoader();


}


}








// SEARCH


function initializeSearch(){


const search =

document.getElementById("searchTask");



if(!search)
return;




search.addEventListener(
"input",
()=>{


const value =
search.value.toLowerCase().trim();




filteredTasks =
tasks.filter(task=>



task.title.toLowerCase()
.includes(value)



||

(task.description || "")
.toLowerCase()
.includes(value)



||

(task.category || "")
.toLowerCase()
.includes(value)



);



displayTasks(filteredTasks);



});


}





function initializeFilters(){



const buttons =
document.querySelectorAll(".filter-btn");



if(buttons.length===0)
return;



buttons.forEach(btn=>{



btn.addEventListener(
"click",
()=>{



buttons.forEach(b=>
b.classList.remove("active")
);



btn.classList.add("active");



filterTasks(
btn.dataset.filter
);



});


});


}







function filterTasks(type){



switch(type){



case "pending":


filteredTasks =
tasks.filter(task=>

task.status &&

task.status.toLowerCase()==="pending"

);


break;





case "completed":


filteredTasks =
tasks.filter(task=>

task.status &&

task.status.toLowerCase()==="completed"

);


break;





case "high":


filteredTasks =
tasks.filter(task=>

task.priority &&

task.priority.toLowerCase()==="high"

);



break;





default:


filteredTasks=[...tasks];


}



displayTasks(filteredTasks);


}



function updateDashboard(){



const total =
document.getElementById("totalTask");

const completed =
document.getElementById("completedTask");

const pending =
document.getElementById("pendingTask");

const high =
document.getElementById("highTask");



const progressPercent =
document.getElementById("progressPercent");


const progressFill =
document.getElementById("progressFill");


const totalCount =
tasks.length;




const completedCount =
tasks.filter(task=>

task.status &&

task.status.toLowerCase()==="completed"

).length;



const pendingCount =
tasks.filter(task=>

task.status &&

task.status.toLowerCase()==="pending"

).length;



const highCount =
tasks.filter(task=>

task.priority &&

task.priority.toLowerCase()==="high"

).length;


if(total)
total.innerText=totalCount;



if(completed)
completed.innerText=completedCount;



if(pending)
pending.innerText=pendingCount;



if(high)
high.innerText=highCount;






let progress=0;



if(totalCount>0){


progress=Math.round(

(completedCount/totalCount)*100

);


}



if(progressPercent)

progressPercent.innerText =
progress+"%";



if(progressFill)

progressFill.style.width =
progress+"%";



}



function showToast(
message,
color="#22c55e"
){



const toast =
document.getElementById("toast");



if(!toast)
return;



const span =
toast.querySelector("span");



if(span)

span.innerText=message;



toast.style.background=color;



toast.classList.add("show");




setTimeout(()=>{


toast.classList.remove("show");


},2500);



}




function showLoader(){


const loader =
document.getElementById("loader");



if(loader)

loader.style.display="flex";


}





function hideLoader(){


const loader =
document.getElementById("loader");



if(loader)

loader.style.display="none";


}


window.addEventListener(
"load",
()=>{


document.body.classList.add("loaded");



fetchTasksFromBackend();



initializeSearch();



initializeFilters();



console.log(
"TaskFlow Loaded Successfully 🚀"
);



});