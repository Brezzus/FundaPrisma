import { Prisma } from "@prisma/client"
import { prisma } from "../libs/prisma"
import { error } from "console"

type CreateUserprops = {
    name: string
    email: string
}

export const createUser = async ({ name, email }: CreateUserprops) => {
    try {
        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        })

        return user
    } catch (error: any) {

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                console.error('Error: Email already exists')
                return false
            }
        }

        console.log('error  creating user:', error)
        console.log('error code', error.code)
    }
}