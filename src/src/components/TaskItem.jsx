import React from 'react';

const TaskItem = ({ task, removeTask }) => {
    return (
        <li style={{ marginBottom: '10px',
            listStyle: 'none '
         }}>
            <span>{task.text}</span>
            <button onClick={() =>
                removeTask(task.id)}
                style={{ marginLeft: '10px',
                    color: 'red'
            }}
            >

                Remover
            </button>
         </li>
    );
};

export default TaskItem;