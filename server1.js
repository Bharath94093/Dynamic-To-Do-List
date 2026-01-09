
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');


function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

   
    const li = document.createElement('li');

   
    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

   
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.classList.add('delete-btn');
    li.appendChild(delBtn);

    
    span.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    
    delBtn.addEventListener('click', () => {
        li.remove();
    });


    todoList.appendChild(li);

    
    input.value = "";
    input.focus();
}


addBtn.addEventListener('click', addTask);


input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});