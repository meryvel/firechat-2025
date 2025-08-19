import { Outlet } from "react-router";


const PublicLayout = () => {
  return (
    <div>
      <Outlet /> 
      {/* Aquí se renderizarán las rutas hijas de este layout */}   
    </div>
  )
}

export default PublicLayout;