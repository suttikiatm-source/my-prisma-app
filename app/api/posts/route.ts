import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// use `prisma` in your application to read and write data in your DB
export function GET() {
    return Response.json({
        message: 'test'
    })
}

// export async function POST(request:Request){
//     const {title, content} = await request.json()
//     const newPost = await prisma.post.create({
//         data: {
//             title,
//             content
//         }


//     })

//     return Response.json(newPost)

// }