//admin 12345
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const TodoModel = require('./models/todo')


const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('process.env.MONGO_URI')

app.get('/get',(req,res)=>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => console.log(err))
})

app.put('/update/:id',(req,res)=>{
    const {id} = req.params;
    const {done} = req.body;
    TodoModel.findByIdAndUpdate({_id: id}, {done: done})
    .then(result =>res.json(result))
    .catch(err => res.json(err))
})

app.delete('/delete/:id',(req,res)=>{
     const {id} = req.params;
     TodoModel.findByIdAndDelete({_id: id})
     .then(result =>res.json(result))
     .catch(err => res.json(err))
})

app.post('/add',(req,res)=>{
    const task = req.body.task;
    TodoModel.create({
        task: task
    }).then(result => res.json(result))
    .catch(err => res.json(err))
})

app.listen(3001, ()=>{
    console.log("Server is Running")
})