import type { UserFirestoreSchema } from "@/schemas/user.schema";
import type { User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "reactfire"


export const useUserActions = () => { 
    
    const db = useFirestore();      //de reactfire

    //Función que crea o actualiza un user en Firestore
    const createOrUpdateUser = async (user: User ) =>{      //User es de tipo firebase/auth

        if (!user) {throw new Error("Usuario no disponible");}

        //Referenciar el documento del usuario en Firestore
        const userDocRef = doc(db, "users", user.uid);

        // Datos del usuario para guardar en Firestore
        const userData: UserFirestoreSchema = {
            uid: user.uid,
            email: user.email || "",
            displayName: user.displayName || "",
            photoURL: user.photoURL || "",
        };

        // Crear o actualizar el documento (merge: true preserva campos existentes)
        return await setDoc(userDocRef, userData, {     //setDoc se usa para crear o actualizar documentos en Firestore
                merge: true,        // merge: true permite actualizar el documento sin sobrescribirlo completamente
            });
    };
    

    return {
        createOrUpdateUser,
    };
}