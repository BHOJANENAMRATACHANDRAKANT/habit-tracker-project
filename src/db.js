import { openDB } from 'idb';

const DB_NAME = 'habitDB';
const STORE_NAME = 'habits';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
    },
  });
};

export const addHabit = async (habit) => {
  const db = await initDB();
  return db.add(STORE_NAME, habit);
};

export const getHabits = async () => {
  const db = await initDB();
  return db.getAll(STORE_NAME);
};

export const updateHabit = async (habit) => {
  const db = await initDB();
  return db.put(STORE_NAME, habit);
};