const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports = {
  async ALL_TODOS(req, res) {
    try {
      const todos = await readDb("todos");
      res.render("index", { todos });
    } catch (err) {
    return globalError(err, res)
    }
  },
   async CREATE_TODO(req, res) {
    try { 
   const { title, desc } = req.body;  
  const todos = await readDb("todos")

      const newTodo = {
        id: todos.length ? todos[todos.length - 1].id + 1 : 1,
        title,
        desc
      };
    
      todos.push(newTodo);
      await writeDb("todos", todos);
   res.redirect("/")
    } catch (err) {
    return globalError(err, res)
    }
  },
  

}  