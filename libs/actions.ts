'use server'
import { ApiResponse, StatusCode } from '@/types/api-response';
import { fetchTodoById } from './data';
import prisma from './prisma';
import { revalidatePath } from 'next/cache';
import { TodoInput } from '@/types/todo';
import { todoInputSchema } from './schema';
import z from 'zod';
import { redirect } from 'next/navigation';
import { isRedirectError } from 'next/dist/client/components/redirect-error';




export async function deleteTodo(id: string): Promise<ApiResponse> {
    try{
        const todo = await fetchTodoById(id)
        if (!todo) 
            return { 
                success: false, 
                message: `Todo with this id : ${id} was not found` 
                // Status: StatusCode.NOT_FOUND,
                // errorCode: errorCode.ITEM_NOT_FOUND
            }
        await prisma.todo.delete({ where: { id } })
        revalidatePath('/todo')
        return {success: true, message: 'Deleted todo successfully' , data: todo}
    }catch(error) {
        return {success: false, message: 'Unexpected error occurred'}
    }
}



export async function createTodo(input: TodoInput): Promise<ApiResponse> {
    try{
        const {success, data, error} = todoInputSchema.safeParse(input);
        if(!success){
            return {
                success: false, 
                message: 'Validation error',
                 details: z.flattenError(error)
                }
        }

        await prisma.todo.create({data})
        // return {success: true, message: 'Created new todo successfully'}
    }catch(error){
        // if(isRedirectError (error)) throw error;
        return {success: false, message: 'Unexpected error occurred'}
    }
    redirect('/todo')  
}


export async function updateTodo(id: string, input: Partial<TodoInput>): Promise<ApiResponse> {
    try{
        const {success, data, error} = todoInputSchema.safeParse(input);
        if(!success){
            return {
                success: false, 
                message: 'Validation error',
                 details: z.flattenError(error)
                }
        }
        const todo = await fetchTodoById(id)
        if (!todo) 
            return { 
                success: false, 
                message: `Todo with this id : ${id} was not found` 
                // Status: StatusCode.NOT_FOUND,
                // errorCode: errorCode.ITEM_NOT_FOUND
            }
            await prisma.todo.update({
                where: {id},
                data
            })
    }catch(error){
        return {success: false, message: 'Unexpected error occurred'}
    }
    redirect('/todo')
}