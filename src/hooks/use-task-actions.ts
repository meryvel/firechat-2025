import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";
import {   
    collection,
    query,
    where,
    addDoc,  
    doc,
    deleteDoc, 
    updateDoc,
} from "firebase/firestore";
import type { Task } from "@/schemas/task.schema";


export const useTaskActions = () => {
    
    const { data: user } = useUser();       //user de reactfire, es decir del usuario logueado

   // console.log(user);
    if (!user) {
        throw new Error("User not authenticated");
    }    

    const db = useFirestore();          // useFirestore que nos permite acceder a la base de datos de Firestore, es decir, la configuracion de la db de nuestro proyecto
    const tasksCollectionRef = collection(db, "tasks");  // Referencia a la colección(tabla) de tareas en Firestore

    const tasksQuery = query(           //query, es la forma de obtener informacion
        tasksCollectionRef,
        where("userId", "==", user!.uid)    // Filtra por el ID del usuario autenticado. ! por que usamos suspense
    );


    //GET
    //Para obtener las tareas del usuario autenticado, utilizando la query definida anteriormente
    const { status, data: tasks } = useFirestoreCollectionData(tasksQuery, {        // useFirestoreCollectionData nos permite obtener los datos de una colección usando una query 
        idField: "id",      // Se agrega el ID del documento a cada objeto, para poder utilizarlo despues
        suspense: true,     // Habilita el modo suspense
    });
  
    
    // CREATE
    const createTask = async (data: {
        title: string;
        description?: string;
    }) => {
            const newTask = {
                ...data,                // SPREAD OPERATOR
                completed: false,       // Por defecto, una tarea nueva no está completada
                userId: user!.uid,      // Asigna el ID del usuario autenticado
            };

        return await addDoc(tasksCollectionRef, newTask);       /// addDoc nos permite agregar un nuevo documento a la colección
        // addDoc devuelve una promesa que se resuelve con el documento creado, ademas le agrega al documento un id
    };

    
    // DELETE
    const deleteTask = async (taskId: string) => {
        const taskDoc = doc(db, "tasks", taskId);    //doc nos permite seleccionar un documento es un hook de Firestore
        return await deleteDoc(taskDoc);    // deleteDoc nos permite eliminar un documento de la colección  
    };


    // TOGGLE  TASK COMPLETED
    const toggleTaskCompleted = async (taskId: string) => {
        const task = tasks.find((task) => task.id === taskId); // Busca la tarea por su ID

        if (!task) {
        throw new Error("Task not found");
        }

        const taskDoc = doc(db, "tasks", taskId);
        return await updateDoc(taskDoc, {       //Metodo de Firestore para actualizar un documento de la coleccion
                    completed: !task.completed, // Cambia el estado de completado
                });
    };


    return {       
        tasks: tasks as Task[],
        isLoading: status === "loading",

        createTask,
        deleteTask,
        toggleTaskCompleted
    };    
}