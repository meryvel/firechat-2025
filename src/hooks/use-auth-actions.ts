import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import type { AuthError } from "firebase/auth";
import { useState } from "react";
import { useAuth } from "reactfire";
import { useUserActions } from "./use-user-actions";


// Definimos una interfaz para el tipo de respuesta de las acciones de autenticación
interface AuthActionResponse {
    success: boolean;
    error: AuthError | null;   //type AuthError de Firebase que contiene información sobre el error ocurrido
}

export const useAuthActions = () => {

    const [loading, setLoading] = useState(false);
    const auth = useAuth();         //hook de ReactFire para obtener la instancia de autenticación de Firebase

    const { createOrUpdateUser } = useUserActions(); // Importar la función de acciones de usuario

    
    //Función para iniciar sesión con email y password
    const login = async (data: {email: string; password: string;}): Promise<AuthActionResponse> => {
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, data.email, data.password);
            return {
                success: true,
                error: null,
            };
        } catch (error) {
            const authError = error as AuthError; //El error se comporta como un AuthError
            return {
                success: false,
                error: authError,
            };
        } finally {
            setLoading(false);
        }
    };


    //Función para registrar un nuevo usuario con email y password y a la vez actualizar su perfil con displayName y photoURL
    const register = async (data: {
        email: string;
        password: string;
        displayName: string;
        /* photoURL?: File */
    }): Promise<AuthActionResponse> => {
        setLoading(true);
        try {
            const currentUser = await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
                // photoURL: data.photoURL ? URL.createObjectURL(data.photoURL) : null, // Uncomment if photoURL is used
            );

            if (currentUser.user) {
                await updateProfile(currentUser.user, {
                            displayName: data.displayName,
                        });
            }

            await createOrUpdateUser(currentUser.user); // Llamar a la función para crear o actualizar el usuario en Firestore es decir en la base de datos

            // Forzar la recarga del usuario para sincronizar con ReactFire      
            await currentUser.user.reload();

            return {
                success: true,
                error: null,
            };
        } catch (error) {
            const authError = error as AuthError;
            return {
                success: false,
                error: authError,
            };
        } finally {
            setLoading(false);
        }
    };


    //Función para iniciar sesión con Google
    const loginWithGoogle = async (): Promise<AuthActionResponse> => {
        setLoading(true);
        try {
            const provider = new GoogleAuthProvider();
            const data = await signInWithPopup(auth, provider);     //Metodo para iniciar sesión con Google de Firebase

            await createOrUpdateUser(data.user); // Llamar a la función para crear o actualizar el usuario en Firestore es decir en la base de datos

            return {
                success: true,
                error: null,
            };
        } catch (error) {
            const authError = error as AuthError;
        return {
            success: false,
            error: authError,
        };
        } finally {
            setLoading(false);
        }
    };

  
    //Función para cerrar sesión
    const logout = async (): Promise<AuthActionResponse> => {
        setLoading(true);
        try {
            await signOut(auth);        //Metodo para cerrar sesión de Firebase
            return {
                success: true,
                error: null,
            };
        } catch (error) {
            const authError = error as AuthError;
            return {
                success: false,
                error: authError,
            };
        } finally {
            setLoading(false);
        }
    };


    return {
        loading,
        login,  
        register,
        loginWithGoogle,
        logout
    };
}             