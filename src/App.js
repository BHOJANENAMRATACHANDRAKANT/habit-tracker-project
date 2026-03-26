import React, { useEffect, useState } from 'react';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import ProgressChart from './components/ProgressChart';
import { addHabit, getHabits, updateHabit } from './db';

function App() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    const data = await getHabits();
    setHabits(data);
  };

  const handleAdd = async (habit) => {
    await addHabit(habit);
    loadHabits();
  };

  const handleToggle = async (habit) => {
    const today = new Date().toISOString().split('T')[0];

    if (!habit.dates.includes(today)) {
      habit.dates.push(today);
    }

    await updateHabit(habit);
    loadHabits();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Habit Tracker</h1>
      <HabitForm onAdd={handleAdd} />
      <HabitList habits={habits} onToggle={handleToggle} />
      <ProgressChart habits={habits} />
    </div>
  );
}

export default App;