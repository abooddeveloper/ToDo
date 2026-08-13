let list_content = document.getElementById("todo-list");

let tasks = [
  `<li class="todo-item">
                    <input type="checkbox" class="todo-checkbox" onclick="toggleTask(this)" />
                    <span class="todo-text"> sample task</span>
                    <button class="edit-btn" onclick="editTask(this)">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(this)" >Delete</button>
                    </li>`
                    ,
                    `<li class="todo-item">
                    <input type="checkbox" class="todo-checkbox" onclick="toggleTask(this)" />
                    <span class="todo-text">second sample task</span>
                    <button class="edit-btn" onclick="editTask(this)">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(this)" >Delete</button>
                    </li>`
                    ,

];
// display the initial tasks
for (let i = 0; i < tasks.length; i++) {
  list_content.innerHTML += tasks[i];
}
// add a new task to the list
function addTask() {
  let input = document.querySelector(".new-todo");
  let task_description = input.value.trim();
  if (task_description) {
    let task = ` <li class="todo-item">
                    <input type="checkbox" class="todo-checkbox" onclick="toggleTask(this)" />
                    <span class="todo-text">${task_description}</span>
                    <button class="edit-btn" onclick="editTask(this)">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
                    
                </li>`;
    tasks.push(task);
    list_content.innerHTML += task;

    input.value = "";
  } else {
    return;
  }
}
// delete a task from the list
function deleteTask(btn){

  task=btn.parentElement; //<li>
  task.remove();
  tasks.splice(tasks.indexOf(task), 1);

}
//edit a task in the list
function editTask(btn) {

    let li = btn.parentElement;

    let span = li.querySelector(".todo-text");

    // Edit case
    if (btn.textContent === "Edit") {

        let input = document.createElement("input");

        input.type = "text";
        input.value = span.textContent;
        input.className = "new-todo";
        
        

        span.replaceWith(input);

        btn.textContent = "Save";
        btn.className = "add-todo";

    }

    // Save case
    else {

        let input = li.querySelector(".new-todo");

        let span = document.createElement("span");

        span.className = "todo-text";
        span.textContent = input.value;

        input.replaceWith(span);

        btn.textContent = "Edit";
        btn.className = "edit-btn";
    }
}
// toggle a task's completion status
function toggleTask(checkbox) {
    let todoList = document.getElementById("todo-list");
  let doneList = document.getElementById("done-list");
    let li = checkbox.parentElement;
    let taskText = li.querySelector(".todo-text");

    if (checkbox.checked) {

        // add line through
        taskText.style.textDecoration = "line-through";
        taskText.style.opacity = "0.7";

        // move to Done list
        doneList.appendChild(li);

    } else {

        // remove line through
        taskText.style.textDecoration = "none";
        taskText.style.opacity = "1";

        // move back to Todo list
        todoList.appendChild(li);

    }

}




