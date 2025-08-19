import { useAuthActions } from "@/hooks/use-auth-actions";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Link } from "react-router";

interface Props {
  type: "login" | "register";
  loading: boolean;         //Estado que se usa para bloquear el boton
}


const CardFooterAuth = ({ type, loading }: Props) => {

    const isLogin = type === "login";

    const { loginWithGoogle } = useAuthActions();

    const handleLoginWithGoogle = async () => {    
        const result = await loginWithGoogle();
        if (result.success) {
            console.log("Login successful");
        } else {
            console.error("Login failed:", result.error);
            toast.error("Login failed: ");
        }
    };

  return (
    <CardFooter className="flex flex-col items-center gap-4">
        <Button 
          onClick={handleLoginWithGoogle} 
          className="w-full"
          variant="outline"
          disabled={loading}  
        >
            <Mail className="mr-2" />
            {isLogin ? "Login with Google" : "Register with Google"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">          
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Link to={isLogin ? "/auth/register" : "/auth/login"}>      
            <Button
                variant="link"
                className="p-0 h-auto font-normal"
            >
                {isLogin ? "Register" : "Sign in"}
            </Button>
            </Link>
        </p>
    </CardFooter>
  )
}

export default CardFooterAuth