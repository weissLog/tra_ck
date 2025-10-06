document.addEventListener('DOMContentLoaded', () => {
    const tasks = [
        { name: "Task 1", description: "Description for Task 1", due_date: "2023-10-01", closed: false },
        { name: "Task 2", description: "Description for Task 2", due_date: "2023-10-05", closed: false },
        { name: "Task 3", description: "Description for Task 3", due_date: "2023-10-10", closed: true },
    ];

    const taskList = document.getElementById('taskList');

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${task.name}</strong><br>${task.description}<br>Due: ${task.due_date}<br>Status: ${task.closed ? 'Closed' : 'Open'}`;
        taskList.appendChild(li);
    });
});
