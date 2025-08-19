import type { Room } from "@/schemas/room.schema";
import { addDoc, collection, getDocs, query, serverTimestamp, where } from "firebase/firestore";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";

export const useRoomActions = () => {

  const db = useFirestore();
  const { data: user } = useUser();     //user logueado

  if (!user) throw new Error("Usuario no autorizado");

  const roomRef = collection(db, "rooms");

  const roomQuery = query(
    roomRef,
    where("participants", "array-contains", user.uid)       //para filtrar los chats del user logueado
  );

  const { data: rooms } = useFirestoreCollectionData(roomQuery, {
    suspense: true,
    idField: "id",
  });


  //buscar un user con email
  const searchUserWithEmail = async (email: string) => {
    
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("email", "==", email));

    const querySnapshot = await getDocs(q);     //getDocs devuelve un array

    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];         // como es un array tomamos el primer elemento 0

    return doc.data();
  };


  const findOrCreateRoom = async (friendEmail: string) => {

    if (!user)
      return {
        success: false,
        message: "Error 401 - No autorizado",
        roomId: null,
      };

    if (user.email === friendEmail)
      return {
        success: false,
        message: "Error 400 - No te puedes buscar a ti mismo",
        roomId: null,
      };

    const friend = await searchUserWithEmail(friendEmail);

    if (!friend)
      return {
        success: false,
        message: "Error 404 - Friend no encontrado",
        roomId: null,
      };

    const existRoom = rooms.find((room) =>
      room.participants.find((uid: string) => uid === friend.uid)
    );

    if (existRoom)
      return {
        success: true,
        message: "Ya existe la sala",
        roomId: existRoom.id,
      };

    const newRoom: Omit<Room, "id"> = {
      createdAt: serverTimestamp(),
      lastMessage: null,
      participants: [friend.uid, user.uid],
    };

    const docRef = await addDoc(roomRef, newRoom);        //el addDoc agrega el id a diferencia del setDoc
    
    return {
      success: true,
      message: "Sala creada",
      roomId: docRef.id,
    };
  };


  return {
    rooms: rooms as Room[],
    findOrCreateRoom
  };
};