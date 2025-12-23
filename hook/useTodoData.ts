import { useEffect, useMemo, useState } from "react"
import { Category, Task, TodoDocument } from "../types/firestore"
import { doc, firestore, onSnapshot, getDoc, updateDoc, setDoc, serverTimestamp, Timestamp } from "../firebase/config";




export const useTodoData = () => {
    const [TodoDocumentData, setTodoDocumentData] = useState<TodoDocument | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        setLoading(true);

        const colRef = doc(firestore, "Todo", "Categories")

        const unsubscribe = onSnapshot(colRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data() as TodoDocument;
                setTodoDocumentData(data);
            } else {
                setTodoDocumentData(null);
            }
            setLoading(false);
        },
            (err: Error) => {
                setError(err);
                setLoading(false);
            }
        )
        return () => unsubscribe();
    }, [])

    const categories = useMemo(() => {
        return TodoDocumentData?.categories || [];
    }, [TodoDocumentData]);

    const getCategoryByIndex = (categoryIndex: number): Category | null => {
        return categories[categoryIndex] || null;
    };

    const getTasksByIndex = (categoryIndex: number): Task[] => {
        return categories[categoryIndex]?.items || [];
    };

    const setTaskDone = async (categoryIndex: number, taskIndex: number): Promise<void> => {
        const docRef = doc(firestore, "Todo", "Categories");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data() as TodoDocument;

            if (data.categories[categoryIndex]?.items[taskIndex]) {
                data.categories[categoryIndex].items[taskIndex].isDone = !data.categories[categoryIndex].items[taskIndex].isDone;

                await updateDoc(docRef, {
                    categories: data.categories
                });
            }
        }
    }

    const addCategory = async (title: string): Promise<void> => {

        if (!title) {
            return
        }

        const docRef = doc(firestore, "Todo", "Categories");
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
            const data = docSnap.data() as TodoDocument

            data.categories.push({
                title,
                items: []
            })

            await updateDoc(docRef, {
                categories: data.categories
            })
        } else {
            await setDoc(docRef, {
                categories: [{
                    title,
                    items: []
                }]
            })
        }
    }

    const deleteCategory = async (categoryIndex: number): Promise<void> => {
        const docRef = doc(firestore, "Todo", "Categories");
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
            const data = docSnap.data() as TodoDocument

            data.categories.splice(categoryIndex)

            await updateDoc(docRef, {
                categories: data.categories
            })
        } else {
            return
        }
    }

    const addTask = async (categoryIndex: number, taskName: string): Promise<void> => {
        const docRef = doc(firestore, "Todo", "Categories");
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
            const data = docSnap.data() as TodoDocument

            data.categories[categoryIndex].items.push({
                taskName: taskName,
                isDone: false,
                createdAt: Timestamp.now()
            })

            await updateDoc(docRef, { 
                categories: data.categories
            })
            
        } else {
            return
        }
    }

    const deleteTask = async (categoryIndex: number, taskIndex: number): Promise<void> => {
        const docRef = doc(firestore, "Todo", "Categories");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data() as TodoDocument;

            if (data.categories[categoryIndex]?.items[taskIndex]) {
                data.categories[categoryIndex].items.splice(taskIndex)

                await updateDoc(docRef, {
                    categories: data.categories
                });
            }
            
        } else {
            return
        }
        
    }

    return { TodoDocumentData, setTaskDone, getCategoryByIndex, getTasksByIndex, categories, loading, error, addCategory, deleteCategory, addTask,deleteTask };
}
