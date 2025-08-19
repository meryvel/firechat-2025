import type { Message } from "@/schemas/room.schema"
import { useUser } from "reactfire";
import FriendEmail from "./friend-email";
import { cn } from "@/lib/utils";
import { Suspense } from "react";


interface Props{
    message: Message
}

const MessageChat = ({ message }: Props) => {

    const { data: user } = useUser();       //usuario logueado o sesion activa
    //console.log("user", user);
    

    const isFriend = user?.uid !== message.senderId;
    //console.log(isFriend);
    //console.log(message.senderId);    
    
      
    return (
        <div className={
            cn(
                "max-w-[150px] p-2 rouner",
                isFriend ? "bg-pink-200 " : "bg-green-100 ml-auto"
            )
        }>
            <p>{message.text}</p>
            <p className="truncate text-xs">        {/* truncate: esta clase sirve para poner ... cuando es muy largo */}
                {isFriend 
                    ?  (
                        <Suspense fallback="Cargando user info">
                            <FriendEmail friendUID={message.senderId}/>
                        </Suspense>
                       ) 
                    : user.email}
            </p>
        </div>
    )
}

export default MessageChat