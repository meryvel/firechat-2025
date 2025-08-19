import Navbar from "@/components/navbar";
import { Suspense } from "react";
import { Navigate, Outlet } from "react-router";
import { useSigninCheck, useUser } from "reactfire";

const AdminLayout = () => {

    const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();
    /*  console.log(
        {
        status,
        signInCheckResult,
        hasEmitted
        }
    ); */

    // Mostrar loading mientras verificamos el estado de autenticación
    if (status === "loading" || !hasEmitted) {
        return <div>Loading...</div>;
    }

    //Redirigir si el usuario no está autenticado
    if ( status === "success" && !signInCheckResult.signedIn) {
        return(
        <Navigate 
            to="/auth/login" 
            replace 
        /> // Reemplaza la ruta actual y nos permite volver atrás
        ); 
    }  
  

    return (
        <Suspense fallback={<div>Loading User...</div>}>      {/*Componente de React*/}
            <AuthenticatedLayout />
        </Suspense>
    ); // Suspense nos permite manejar el estado de carga de los datos del usuario, es decir, mientras se obtiene el usuario

}

export default AdminLayout;

const AuthenticatedLayout = () => {
    useUser({           //useUser metodo que nos permite obtener los datos del usuario autenticado, de reactFire, solo lo llamamos
        suspense: true, // Con true habilitamos el modo suspense para obtener el usuario
    });
 
 
    return (
        <div>
            <Navbar />
            <div className="container mx-auto p-4">
                <Outlet />
            </div>
        </div>
    );
};