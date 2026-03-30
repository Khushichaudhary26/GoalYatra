import axios from 'axios';

const API_URL = 'http://localhost:5001/api/goals';

export const getGoals = async () => {
    try {
        const response = await axios.get(API_URL);
        localStorage.setItem('goals', JSON.stringify(response.data));
        return response.data;
    } catch (err) {
        console.error('API error, falling back to LocalStorage', err);
        const local = localStorage.getItem('goals');
        return local ? JSON.parse(local) : [];
    }
};

export const createGoal = async (goalData) => {
    try {
        const response = await axios.post(API_URL, goalData);
        const current = JSON.parse(localStorage.getItem('goals') || '[]');
        localStorage.setItem('goals', JSON.stringify([response.data, ...current]));
        return response.data;
    } catch (err) {
        console.error('API error saving goal', err);
        const localGoal = { ...goalData, _id: Date.now().toString(), createdAt: new Date() };
        const current = JSON.parse(localStorage.getItem('goals') || '[]');
        localStorage.setItem('goals', JSON.stringify([localGoal, ...current]));
        return localGoal;
    }
};

const calculateProgress = (goal) => {
    if (!goal.subtasks || goal.subtasks.length === 0) return 0;
    const completed = goal.subtasks.filter(s => s.completed).length;
    return Math.round((completed / goal.subtasks.length) * 100);
};

export const updateGoal = async (id, updateData) => {
    try {
        const currentLocal = JSON.parse(localStorage.getItem('goals') || '[]');
        const originalGoal = currentLocal.find(g => g._id === id);

        let mergedGoal = { ...originalGoal, ...updateData };
        mergedGoal.progress = calculateProgress(mergedGoal);

        const response = await axios.patch(`${API_URL}/${id}`, mergedGoal);
        const updated = currentLocal.map(g => g._id === id ? response.data : g);
        localStorage.setItem('goals', JSON.stringify(updated));
        return response.data;
    } catch (err) {
        console.error('API error updating goal', err);
        const current = JSON.parse(localStorage.getItem('goals') || '[]');
        const updated = current.map(g => {
            if (g._id === id) {
                const newGoal = { ...g, ...updateData };
                newGoal.progress = calculateProgress(newGoal);
                return newGoal;
            }
            return g;
        });
        localStorage.setItem('goals', JSON.stringify(updated));
        return updated.find(g => g._id === id);
    }
};

