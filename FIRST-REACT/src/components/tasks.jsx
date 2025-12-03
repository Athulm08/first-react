import React from 'react';

const Tasks = () => {
  const tasks = [
    { id: 1, name: 'a' },
    { id: 2, name: 'b' },
    { id: 3, name: 'c' }
  ];

  return (
    <div>
      <ul>
        {
          tasks.map(task => (
            <li key={task.id}>{task.name}</li>
          ))
        }
      </ul>
      <ul>
        {/* explicit return */}
        {
            tasks.map(task => {
                
                //   const style = { color: task.id % 2 === 0 ? 'orange' : 'red' };
                //   return <li key={task.id} style={style}>{task.name}</li>;

                const isEven = task.id % 2 === 0;
                return (
                  <li
                    key={task.id}
                    style={{ color: isEven ? 'orange' : 'red' }}
                  >
                    {task.name}
                  </li>
                );  
              
            })
        }

      </ul>
    </div>
  );
};

export default Tasks;
