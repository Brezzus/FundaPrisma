import { Router } from 'express'
import { prisma } from '../libs/prisma'
import { createUser, createUsers, getAllUsers, getUserByEmail } from "../services/user"
import { error } from 'console';

export const mainRouter = Router();

mainRouter.get('/ping', (req, res) => {
    res.json({ pong: true });
});

mainRouter.post('/user', async (req, res) => {
    const user = await createUser({
            name:'Wild Bill ',
            email:'wild.bill@exemplo.com', 
            posts: {
                create: {
                    title: 'Post 1 - Wild Bill',
                    content: 'Content of post 1 - Wild Bill'
                }
            }
    })
    if(user) {
        res.status(201).json({ user });
    } else {
        res.status(400).json({ error: 'Email already exists'})
    }
    res.json(user)
})

mainRouter.post('/users', async (req, res) => {
    const result = await createUsers([
        { name: 'Alice Smith', email: 'alicesmi@exemplo.com' },
        { name: 'Alanzoka', email: 'alan@exemplo.com' },
        { name: 'Nathan Drake', email: 'drakenate@exemplo.com' },
        { name: 'Malaquias ', email: 'mala@exemplo.com' },
    ])
    if(result){
    res.status(201).json({ok: true })
    }else{
        res.status(400).json({ error: 'Error creating users'})
    }
})

mainRouter.get('/users', async (requestAnimationFrame, res) => {
    const users = await getAllUsers()
    if (users) {
        res.json ({ users })
    } else {
        res.status(500).json({ error:'Error fetching user'})
    }
})

mainRouter.get ('/user', async (req, res) => {
    const user = await getUserByEmail('drakenate@exemplo.com')
    if (user) {
        res.json({ user })
    }else{
        res.status(404).json({ error: 'User not found' })
    }
})