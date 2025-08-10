//mongo db
const mongo = require("mongoose");
mongo.connect("mongodb+srv://bhaviltushir:cvYhD6fK5kMaSmUL@cluster0.7ykydg8.mongodb.net/NEW_YEAR")
const todoschema  = mongo.Schema({
    title : String,
    description : String,
    completed : Boolean
})
const todo = mongo.model('Todos' , todoschema);

module.exports = {
    todo : todo
}