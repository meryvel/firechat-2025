import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { AuthProvider, FirestoreProvider, StorageProvider, useFirebaseApp } from "reactfire";

interface Props {
  children?: React.ReactNode;
}

const FirebaseServices = ({ children }: Props) => {

  const app = useFirebaseApp();         //hook de Firebase para obtener la instancia de la aplicación

  //Preconfiguracion de servicios de Firebase
  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const storage = getStorage(app);


  return (
    <AuthProvider sdk={auth}>             
      {/* Proveedor de Firestore y Storage para que estén disponibles en toda la aplicación */}
      <FirestoreProvider sdk={firestore}>
        <StorageProvider sdk={storage}>
          {children}
        </StorageProvider>
      </FirestoreProvider>
    </AuthProvider>
  )
}

export default FirebaseServices;