const a = require("zod")

const createTodo = a.object({
   title : a.string(),
    description : a.string()
})

const updateTodos = a.object({
    id : a.string()
})
 module.exports = {
    createTodo : createTodo,updateTodos : updateTodos
 }