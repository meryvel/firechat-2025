export interface UserFirestoreSchema {    //usuario que se guarda en la coleccion
  uid: string; // ID del usuario en Firestore    
  email: string; // Email del usuario
  displayName?: string; // Nombre del usuario, opcional
  photoURL?: string; // URL de la foto del usuario, opcional  
}
