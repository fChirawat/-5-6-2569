import db from "./db.json";

// delay helper
const delay = (ms) => new Promise(res => setTimeout(res, ms));

/* =========================
   LOGIN (Mock Auth)
========================= */
export async function login(username) {
  await delay(1000);

  const user = db.users.find(u => u.username === username);

  return user || null;
}

/* =========================
   GET USERS
========================= */
export async function getUsers() {
  await delay(300);
  return db.users;
}

/* =========================
   GET TASKS
========================= */
export async function getTasks() {
  await delay(300);
  return db.tasks;
}

/* =========================
   CREATE TASK (ADMIN)
========================= */
export async function createTask(task) {
  await delay(300);

  const newTask = {
    id: db.tasks.length + 1,
    ...task
  };

  db.tasks.push(newTask);
  return newTask;
}

/* =========================
   UPDATE STATUS (EMPLOYEE)
========================= */
export async function updateTaskStatus(id) {
  await delay(300);

  const task = db.tasks.find(t => t.id === id);

  if (task) {
    task.status = "Done";
  }

  return task;
}