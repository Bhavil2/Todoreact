const express = require("express")
const app = express();
const zod = require("zod");
const {createTodo} = require("./types")
const {updateTodos} = require("./types")

const {todo} = require("./db")
const mongo = require("mongoose");
const cors = require("cors")

const { json } = require("body-parser");

app.use(express.json());
app.use(cors());

app.post('/todo', async function(req, res){
 const createPayload = req.body;
 const parsedpayload = createTodo.safeParse(createPayload);
 if(!parsedpayload.success){
    return res.status(401).send("Not valikd Todo")
 }
 await todo.create({
    title : createPayload.title,
    description : createPayload.description,
    completed : false
 })
 res.json({
    msg : "Todo created"
 })
 return;
})

app.get('/todos', async function(req, res){
    const todos = await todo.find({})
    res.json({todos})
})

app.put('/completed', async function(req , res){
 const createPayload = req.body;
 const parsedpayload = createTodo.safeParse(createPayload);
  
 if(!parsedpayload.success){
    return res.status(401).send("Not valid Todo")
 }
 
 await todo.update({
    _id : req.body.id
 }, {
    completed :True
 })
 res.json({
    msg : "Todd is Completed "
 })
})

app.listen(3000, function(){
    console.log("Server is running")
})
