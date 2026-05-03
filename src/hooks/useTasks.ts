import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc
} from 'firebase/firestore';
import { useEffect, useMemo, useState } from 'react';
import { db } from '../firebase/config';
import { Task, TaskInput, TaskStatus } from '../types/task';
import { calculateTaskScore } from '../utils/scheduling';
import { useAuth } from './useAuth';

export const useTasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tasksCollection = useMemo(() => {
    if (!user) return null;
    return collection(db, 'users', user.uid, 'tasks');
  }, [user]);

  useEffect(() => {
    if (!user || !tasksCollection) {
      setTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const taskQuery = query(tasksCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      taskQuery,
      (snapshot) => {
        const items = snapshot.docs.map((taskDoc) => ({
          id: taskDoc.id,
          ...taskDoc.data()
        })) as Task[];

        setTasks(items);
        setLoading(false);
      },
      (snapshotError) => {
        setError(snapshotError.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user, tasksCollection]);

  const createTask = async (input: TaskInput) => {
    if (!user || !tasksCollection) return;

    const now = new Date().toISOString();
    const calculatedScore = calculateTaskScore(input);

    await addDoc(tasksCollection, {
      ...input,
      userId: user.uid,
      calculatedScore,
      createdAt: now,
      updatedAt: now,
      completedAt: null
    });
  };

  const updateTask = async (taskId: string, input: Partial<TaskInput>) => {
    if (!user) return;

    const existingTask = tasks.find((task) => task.id === taskId);
    if (!existingTask) return;

    const mergedTask = {
      ...existingTask,
      ...input
    };

    const completedAt =
      mergedTask.status === 'completed' && existingTask.status !== 'completed'
        ? new Date().toISOString()
        : mergedTask.status === 'completed'
          ? existingTask.completedAt ?? new Date().toISOString()
          : null;

    const taskRef = doc(db, 'users', user.uid, 'tasks', taskId);
    await updateDoc(taskRef, {
      ...input,
      completedAt,
      calculatedScore: calculateTaskScore(mergedTask),
      updatedAt: new Date().toISOString()
    });
  };

  const deleteTask = async (taskId: string) => {
    if (!user) return;
    await deleteDoc(doc(db, 'users', user.uid, 'tasks', taskId));
  };

  const setTaskStatus = async (taskId: string, status: TaskStatus) => {
    await updateTask(taskId, { status });
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    setTaskStatus
  };
};
