document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "https://jsonplaceholder.typicode.com/todos";
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const loading = document.getElementById("loading");

  class TodoAPI {
    static async get() {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = await fetch(API_URL + "?_limit=5");
      return response.json();
    }

    static async add(text) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ title: text, completed: false }),
        headers: { "Content-Type": "application/json" },
      });
      return response.json();
    }

    static async delete(id) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await fetch(API_URL + "/" + id, { method: "DELETE" });
    }
  }

  function renderTask(task) {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
            <span class="task-text">${task.title}</span>
            <button class="btn delete-btn">Удалить</button>
        `;

    li.querySelector(".task-text").addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click", async () => {
      try {
        toggleLoading(true);
        await TodoAPI.delete(task.id);
        li.remove();
      } catch (error) {
        alert("Ошибка при удалении задачи");
      } finally {
        toggleLoading(false);
      }
    });

    return li;
  }

  async function loadTasks() {
    try {
      toggleLoading(true);
      const tasks = await TodoAPI.get();
      tasks.forEach((task) => taskList.append(renderTask(task)));
    } catch (error) {
      alert("Ошибка загрузки задач");
    } finally {
      toggleLoading(false);
    }
  }

  taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();

    if (text) {
      try {
        toggleLoading(true);
        const newTask = await TodoAPI.add(text);
        taskList.append(renderTask({ ...newTask, title: text }));
        taskInput.value = "";
      } catch (error) {
        alert("Ошибка при добавлении задачи");
      } finally {
        toggleLoading(false);
      }
    }
  });

  function toggleLoading(show) {
    loading.style.display = show ? "flex" : "none";
    loading.animate([{ opacity: show ? 0 : 1 }, { opacity: show ? 1 : 0 }], {
      duration: 300,
    });
    taskForm.querySelector("button").disabled = show;
  }

  loadTasks();
});
