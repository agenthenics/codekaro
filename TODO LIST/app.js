let addTask = document.querySelector('#addTask');
let title =document.querySelector('#taskTitle');
let date =document.querySelector('#dateDuration');
let addbtnicon = document.querySelector('#add-btn');
let addTaskDisplay = document.querySelector('#addTaskDisplay');
let taskContainer = document.querySelector('#taskContainer');

const taskArrays = [];

addbtnicon.addEventListener('click',(e)=>{
    addTaskDisplay.classList.remove('hidden');
});

addTask.addEventListener('click',(task)=>{
   let titleValue = title.value;
   let dateValue = date.value;
    let taskArray = {
        title : titleValue,
        duration : dateValue
    }
    taskArrays.push(taskArray);    
    addTaskDisplay.classList.add('hidden');
    showTasks();
});

function showTasks(){
    taskContainer.innerHTML='';
    taskContainer.classList.remove('hidden');
    
    let bgColor = '';
    taskArrays?.forEach((data, index) => { 
        if(data.status==='done'){
            bgColor = 'bg-green-300';
        }else if(data.status==='deleted'){
            bgColor = 'bg-red-300';
        }else{
            bgColor = 'bg-white-300';
        }
        let div = document.createElement('div');
        div.innerHTML = `<div class="border px-1 py-2 rounded ${bgColor}" data-id="${index}">
                    <p class="font-bold text-sm mb-2">${data.title} - <span class="font-bold">${data.duration}</span></p>  
                    <button type="button" id="taskCompleted" data-task-id="taskCompleted${index}" class="btn-ready" data-id="${index}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Marked as Not Done
                    </button>
                    <button id="taskDeleted" class="delete-btn" type="button" data-id="${index}">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                        Delete
                    </button>                
                </div>`;    
    taskContainer.append(div);
     let taskCompletedBtn = document.querySelectorAll('#taskCompleted');    
     taskCompletedBtn.forEach((taskCompleted)=>{
        taskCompleted.addEventListener('click',(e)=>{
            let index = e.target.getAttribute('data-id');            
            let todo = taskArrays[index];            
            todo.status = 'done';
            const element = document.querySelectorAll('[data-task-id="taskCompleted0"]');
            console.log(element);            
            element.innerText = "Marked as Completed";            
            // taskContainer.innerHTML='';                           
            showTasks();
        })
     });
  
    let taskDeletedBtn = document.querySelectorAll('#taskDeleted');    
        taskDeletedBtn.forEach((taskDeleted)=>{
            taskDeleted.addEventListener('click',(e)=>{
                let index = e.target.getAttribute('data-id');            
                let todo = taskArrays[index];            
                todo.status = 'deleted';
                // taskContainer.innerHTML="";
                showTasks();
            })
        })
    });
}

 
     
new Sortable(taskContainer, {
    animation: 150,
    ghostClass: 'blue-background-class'
});