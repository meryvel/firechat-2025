import { useState } from "react";
import { updateProfile, type AuthError } from "firebase/auth";
import { useUser } from "reactfire";
import { useUserActions } from "./use-user-actions";


export const useProfileActions = () => {

    const [ loading, setLoading ] = useState(false);
    const { data: user} = useUser();            //hook para obtener el currentUser

    const { createOrUpdateUser } = useUserActions();

  
    //Función para actualizar el perfil del usuario
    const updateUserProfile = async (data: {
        displayName?: string;
        photoURL?: string;
    }) => {

        if (!user) {
            throw new Error("User not authenticated");
        }

        setLoading(true);
        try {           
            // Actualizar el perfil del usuario
            await updateProfile(user, {             //Metodo de Firebase/auth para actualizar el perfil
                displayName: data.displayName || user.displayName,      //Contempla en el caso q no se envie info para actulizar mantiene la que ya tenia
                photoURL: data.photoURL || user.photoURL,
            });

            await createOrUpdateUser({
                    ...user,
                    ...data,
                }); // Llamar a la función para crear o actualizar el usuario en Firestore es decir en la base de datos

            return { 
                        success: true,
                        error: null
                    };
        } catch (error) {
            console.error("Error updating profile:", error);
            return { 
                        success: false, 
                        error: error as AuthError, 
                    };
        } finally {
            setLoading(false);
        }
    }

    return {
        updateUserProfile,
        loading
    }    
}   