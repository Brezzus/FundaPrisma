import { Router } from 'express'
import { prisma } from '../libs/prisma'
import { createUser, createUsers } from "../services/user"
import { error } from 'console';

export const mainRouter = Router();

mainRouter.get('/ping', (req, res) => {
    res.json({ pong: true });
});

mainRouter.post('/user', async (req, res) => {
    const user = await createUser({
            name:'João banana',
            email:'joao.banana@exemplo.com' 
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