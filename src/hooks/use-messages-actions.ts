import type { LastMessage, Message } from "@/schemas/room.schema";
import { addDoc, collection, doc, orderBy, query, serverTimestamp, updateDoc } from "firebase/firestore";

import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";


export const useMessageActions = (roomId: string) => {

    const {data: user} = useUser();

    const db = useFirestore();

    const messageRef = collection(db, "rooms", roomId, "messages");
                        //enviamos la db, la coleccion principal, el id y la subcoleccion

    const messageQuery = query(messageRef, orderBy("timestamp", "asc"));

    const { data: messages } = useFirestoreCollectionData(messageQuery, {
        suspense: true,
        idField: "id",
    });


    const sendMessage = async (text: string) => {

        if (!user) throw new Error("useMessageActions: 401- No existe usuario");
        if (!text) throw new Error("useMessageActions: 400 - error usuario");

        const timestamp = serverTimestamp();    //de firestore

        // crear mensaje
        // Usar Omit para excluir 'id' al crear el mensaje
        const messageData: Omit<Message, "id"> = {      //Omit(es de Typescript) recibe la interface y como en el documento no existe el id ya que lo generamos por programacion lo omite
            text: text.trim(),
            senderId: user.uid,
            timestamp,
        };

        // actualizar lastMessage en el room
        const roomRef = doc(db, "rooms", roomId);       //referencia al room

        const lastMessage: LastMessage = {
            senderId: user.uid,
            text: text.trim(),
            timestamp,
        };

        await Promise.all([                 //se usa cuando tenemos dos o mas promesas, y de esta forma se ejecutan en paralelo 
            addDoc(messageRef, messageData),
            updateDoc(roomRef, { lastMessage }),    //como modificamos un solo campo, se lo pasamos como un objeto {}
        ]);
    };

    return {
        messages: messages as Message[],
        sendMessage
    };
};