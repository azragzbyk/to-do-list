const addBtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Başlangıçta localStorage’dan görevleri yükle
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => addTask(task.text, task.completed));

addBtn.addEventListener('click', () => {
  const taskText = todoInput.value.trim();
  if(taskText !== '') {
    addTask(taskText);
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    todoInput.value = '';
  }
});

function addTask(taskText, completed = false) {
  const li = document.createElement('li');
  li.textContent = taskText;
  if(completed) li.classList.add('completed');

  // Tamamlandı özelliği
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    updateLocalStorage();
  });

  // Silme butonu
  const delBtn = document.createElement('button');
  delBtn.textContent = 'delete';
  delBtn.className = 'delete-btn';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // li click eventini tetiklememesi için
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(delBtn);
  todoList.appendChild(li);
}

// localStorage güncelleme fonksiyonu
function updateLocalStorage() {
  const updatedTasks = [];
  todoList.querySelectorAll('li').forEach(li => {
    updatedTasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
}
