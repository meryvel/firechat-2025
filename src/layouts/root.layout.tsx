// Es el layout raíz de la aplicación Aquí se pueden agregar servicios globales como Firebase, Context API, etc.
import { Toaster } from "@/components/ui/sonner"
import { Outlet } from "react-router";


const RootLayout = () => {
    return (
        <div>
            <Outlet /> 
            {/* Aquí se renderizarán las rutas hijas de este layout */}   
            <Toaster 
                position="top-right"
                richColors
            />
            {/* Componente Toaster para mostrar notificaciones globales, al estar en el root nos permite usarlo en todas las rutas que engloba */}
        </div>
    )
}

export default RootLayout;