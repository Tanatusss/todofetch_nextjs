import { Status, Todo } from "@/prisma/generated/prisma";
import prisma from "./prisma";
import { simulateLoading } from "./utils";

export async function fetchLatestTodo(query?: { 
    limit?: number 
    search?: string
}) {
    const todos = await prisma.todo.findMany({
        where: {title: {contains: query?.search, mode: 'insensitive'}},
        take: query?.limit,
        orderBy: {
            createdAt: 'desc'
        }
    });
    return (
         todos
    );
}




export async function  countTodo() {
    //SELECT COUNT(status), status FROM todo GROUP BY STATUS : [comppleted: 4, pending: 6,]
    const data =await prisma.todo.groupBy({
        by: 'status',
        _count: {
            status: true
        }
    });
    console.log(data) 
//     [
//   { _count: { status: 3 }, status: 'completed' },
//   { _count: { status: 5 }, status: 'pending' }
// ]
// [
//   { _count: { status: 3 }, status: 'completed' },
//   { _count: { status: 5 }, status: 'pending' }
// ]
//ควรทำ {completed:3, pending:5}
const result: Record<Status, number> = {
    completed: 0,
    pending: 0
};
data.forEach(el => {
    result[el.status] = el._count.status;
})
console.log(result)
    return (
        result
    );
}

export async function fetchTodoById(id: string): Promise<Todo | null>  {
    return prisma.todo.findUnique({
        where: {id}
    })
}
