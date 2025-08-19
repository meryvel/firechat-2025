
import type { UserFirestoreSchema } from "@/schemas/user.schema";
import { doc } from "firebase/firestore";
import { useFirestore, useFirestoreDocData } from "reactfire";

export const useFriendInfo = (friendUID: string) => {

    const db = useFirestore();

    const friendDocRef = doc(db, "users", friendUID);

    const { data: friend } = useFirestoreDocData(friendDocRef, {    //nos trae un unico documento
       // idField: "uid",
        suspense: true,
    });

    return {
       friend: friend as UserFirestoreSchema,
    }
};