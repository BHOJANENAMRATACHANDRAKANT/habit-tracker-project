import React from 'react';

const HabitList = ({ habits, onToggle }) => {
  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      {habits.map((habit) => (
        <div key={habit.id}>
          <h3>{habit.name}</h3>
          <button onClick={() => onToggle(habit)}>
            {habit.dates.includes(today) ? 'Done ✅' : 'Mark Done'}
          </button>
          <p>Streak: {habit.dates.length}</p>
        </div>
      ))}
    </div>
  );
};

export default HabitList;