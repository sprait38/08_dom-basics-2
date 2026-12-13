const createAppTitle = (title) => {
  const appTitle = document.createElement('h1');
  appTitle.textContent = title;

  return appTitle;
};

const createTodoForm = () => {
  const form = document.createElement('form');
  const input = document.createElement('input');
  const addButton = document.createElement('button');
  const wrapper = document.createElement('div');

  addButton.disabled = true;

  input.addEventListener('input', () => {
    addButton.disabled = !input.value.length;
  });

  form.classList.add('input-group', 'mb-3');
  input.classList.add('form-control');
  input.placeholder = 'Введите название дела';
  addButton.classList.add('btn', 'btn-primary');
  addButton.type = 'submit';
  wrapper.classList.add('input-group-append');
  addButton.textContent = 'Добавить дело';

  wrapper.append(addButton);
  form.append(input, wrapper);

  return {
    form,
    input,
    addButton,
  };
};

const createTodoList = () => {
  const list = document.createElement('ul');
  list.classList.add('list-group');

  return list;
};

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const createTodoItem = (name, id) => {
  const todoItem = document.createElement('li');
  const btnWrapper = document.createElement('div');
  const doneBtn = document.createElement('button');
  const deleteBtn = document.createElement('button');

  todoItem.id = id || generateId();

  todoItem.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
  doneBtn.classList.add('btn', 'btn-success');
  deleteBtn.classList.add('btn', 'btn-danger');
  doneBtn.type = 'button';
  deleteBtn.type = 'button';
  todoItem.textContent = name;
  doneBtn.textContent = 'Готово';
  deleteBtn.textContent = 'Удалить';

  btnWrapper.append(doneBtn, deleteBtn);
  todoItem.append(btnWrapper);

  return {
    todoItem,
    doneBtn,
    deleteBtn,
    btnWrapper,
  };
};

const getTodoArray = (key) => JSON.parse(localStorage.getItem(key)) || [];

const saveTodoArray = (key, arr) => {
  localStorage.setItem(key, JSON.stringify(arr));
};

const changeItemDone = (arr, id) => {
  const item = arr.find((obj) => obj.id === id);

  if (item) {
    item.done = !item.done;
  }
};

const completeTodoItem = (item, btn, key) => {
  btn.addEventListener('click', () => {
    const todoArray = getTodoArray(key);
    changeItemDone(todoArray, item.id);
    saveTodoArray(key, todoArray);
    item.classList.toggle('list-group-item-success');
  });
};

const deleteTodoItem = (item, btn, key) => {
  btn.addEventListener('click', () => {
    if (window.confirm('Вы уверены?')) {
      const todoArray = getTodoArray(key).filter((obj) => obj.id !== item.id);
      saveTodoArray(key, todoArray);
      item.remove();
    }
  });
};

function createTodoApp(container, title, key) {
  const appTitle = createAppTitle(title);
  const appForm = createTodoForm();
  const appList = createTodoList();

  container.append(appTitle, appForm.form, appList);

  const renderTodoItem = (obj) => {
    const todoItem = createTodoItem(obj.name, obj.id);

    if (obj.done) {
      todoItem.todoItem.classList.add('list-group-item-success');
    }

    completeTodoItem(todoItem.todoItem, todoItem.doneBtn, key);
    deleteTodoItem(todoItem.todoItem, todoItem.deleteBtn, key);

    appList.append(todoItem.todoItem);
  };

  getTodoArray(key).forEach(renderTodoItem);

  appForm.form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = appForm.input.value.trim();

    if (!name) {
      return;
    }

    const todoItem = createTodoItem(name);

    completeTodoItem(todoItem.todoItem, todoItem.doneBtn, key);
    deleteTodoItem(todoItem.todoItem, todoItem.deleteBtn, key);

    const todoArray = getTodoArray(key);
    todoArray.push({
      name,
      id: todoItem.todoItem.id,
      done: false,
    });
    saveTodoArray(key, todoArray);

    appList.append(todoItem.todoItem);
    appForm.input.value = '';
    appForm.addButton.disabled = true;
  });
}

window.createTodoApp = createTodoApp;
