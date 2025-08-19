import { taskZodSchema, type TaskZodSchemaType } from "@/lib/zod.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTaskActions } from "@/hooks/use-task-actions";
import { useTransition } from "react";
import { toast } from "sonner";


const FormTask = () => {

    const [isPending, startTransition] = useTransition();   // useTransition nos permite manejar el estado de carga de la creación de la tarea
                                                            // isPending es un booleano que indica si la transición está en curso
                                                            // startTransition es una función que se utiliza para iniciar la transición, para ver el estado de una promesa asíncrona

    const { createTask } = useTaskActions();

    const form = useForm<TaskZodSchemaType>({
        resolver: zodResolver(taskZodSchema),
        defaultValues: {
                    title: "",
                    description: "",
                },
    });
    
    function onSubmit(values: TaskZodSchemaType) {
        startTransition(async () => {
            try {
                await createTask(values);
                form.reset();
            } catch (error) {
                console.error("Error creating task:", error);
                toast.error("Failed to create task");
            }
        });
        //console.log("Form submitted with values:", values);        
    }


  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="Task title"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="Task description"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
            type="submit"
            disabled={isPending}    //para bloquear el boton mientras se crea la taera, mediante useTransition
        >
            {isPending ? "Creating..." : "Create Task"}
        </Button>
      </form>
    </Form>
  )
}

export default FormTask