export interface Task {
    id: string;
    title: string;
    description?: string;   // con ? indicamos que este campo es opcional
    completed: boolean;
    userId: string; // Reference to user de UserFirestoreSchema
}

//Los schemas o models son los datos estructurados de nuestro negocio, es decir los documentos de la coleccion en Firestore