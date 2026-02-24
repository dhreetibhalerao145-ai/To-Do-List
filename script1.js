
function addTask(){
 const newTask = document.createElement('li');
 const taskList = document.getElementById('taskList')
 taskList .appendChild(newTask)
 newTask.textContent = document.getElementById('inputTask').value
 document.getElementById('inputTask').value = " "
 deleteTask(newTask)
    newTask.onclick = function(){
        newTask.classList.toggle('completed');
    }
}


function deleteTask(newTask)
 {
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "❌";
    deleteBtn.style.backgroundColor = "transparent";
        deleteBtn.style.border = "none";
        deleteBtn.style.cursor = "pointer";
    newTask.appendChild(deleteBtn);
    deleteBtn.onclick=function()
    {
        newTask.remove();
    }
   
}

const input = document.getElementById('inputTask');
input.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});