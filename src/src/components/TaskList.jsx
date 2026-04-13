import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, removeTask }) => {
    if (tasks.length === 0) {
        return <p>Nenhuma tarefa cadastrada</p>;
    }

    return (
        <ul>
            {tasks.map((task) => (
                <TaskItem key={task.id}
                task={task} removeTask={removeTask} />
            ))}
        </ul>
    );
};

export default TaskList;
