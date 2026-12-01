import { readFile,writeFile } from "fs/promises"
import { config } from "../config/index.js"

async function readTasks() {

    const obj = await readFile(config.dataFile, 'utf8');
    return JSON.parse(obj);
}

async function writeTasks(tasks) {
    await writeFile(config.dataFile, JSON.stringify(tasks, null, 2));
}


export async function findAll({ status }) {
    const tasks = await readTasks();
    console.log("enters status", status)

    if (status != null && status != undefined) {
        return tasks.find(task => task.status === status)
    }
    return tasks;
}

export async function findById(id) {
    const tasks = await readTasks();
    return tasks.find(task => task.id == id) ?? null;
}

export async function findByTitle(title) {
    return (await readTasks()).find(t => t.title === title) ?? null;
}


export async function create(data) {
    let tasks = await readTasks()
    const newTask = {
        "id": Math.max(0, ...tasks.map(task => Number(task.id))) + 1,
        "title": data.title || null,
        "description": data.description || null,
        "status": data.status || "todo",
        "due_date": data.due_date || null,
        "created_at": new Date().toISOString(),
        "updated_at": new Date().toISOString()
    }
    tasks = [...tasks, newTask]
    await writeTasks(tasks)
    return newTask

}
export async function replace(id, data) {
    const tasks = await readTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;
    tasks[index] = {
        id,
        title: data.title,
        description: data.description ?? null,
        status: data.status ?? 'todo',
        due_date: data.due_date ?? null,
        created_at: tasks[index].created_at,
        updated_at: new Date().toISOString()
    };
    await writeTasks(tasks);
    return tasks[index];
}

export async function update(id, data) {
    const tasks = await readTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) return null;
    for (const field of ['title', 'description', 'status', 'due_date']) {
        if (data[field] !== undefined) task[field] = data[field];
    }
    task.updated_at = new Date().toISOString();
    await writeTasks(tasks);
    return task;
}
export async function remove(id) {
    const tasks =await readTasks()
    const task = tasks.find(task =>task.id===id) || null
    if(task==null)
        return false
    const updatedTasks = tasks.filter(task => Number(task.id) !== Number(id));
    await writeTasks(updatedTasks)
    return true

}