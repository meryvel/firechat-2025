import CardFooterAuth from "@/components/card-footer-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../../components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { useAuthActions } from "@/hooks/use-auth-actions";
import { loginZodSchema, type LoginZodSchemaType } from "@/lib/zod.schema";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner";


const LoginPage = () => {

    const { loading, login } = useAuthActions(); 

    const form = useForm<LoginZodSchemaType>({
        resolver: zodResolver(loginZodSchema),
        defaultValues: {
        email: "",
        password: "",
        },
    });  

    const onSubmit = async (data: LoginZodSchemaType) => {
        const response = await login(data);
        //console.log(response);  

        if (!response.success) {
            console.log(response);
            if (response.error?.code === "auth/invalid-credential") {
                //toast.error("Invalid email or password.");
                /* form.setError("email", {
                type: "manual",
                message: "Invalid email or password.",
                });  //Al campo email le asignamos el error

                form.setError("password", {
                type: "manual",
                message: "Invalid email or password.",
                }); */

                //Otra alternativa es usar toast y mostrar el error de forma global
                toast.error("Invalid email or password.");      //Toast de Sonner para mostrar el error
            } 
            return;
        }
    }
    

    return (
        <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                    Login to your account using email and password or with Google
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="Enter your email" 
                                                {...field} 
                                            />
                                        </FormControl>                                    
                                        <FormMessage />
                                    </FormItem>
                                )}
                        />

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder="********"                                             
                                                {...field} 
                                            />
                                        </FormControl>                                    
                                        <FormMessage />
                                    </FormItem>
                                )}
                        />
                        <Button 
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        <CardFooterAuth 
            type="login"
            loading={loading} 
        />
        </Card>
    )
}

export default LoginPage;