const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports = {
     async GET_TODOS(req, res){
         try {
            let todos = await readDb("todos");
            return res.json(todos)
            
         } catch (err) {
            return globalError(req, res)     
         }

    },
       async UPDATE_TODO(req, res){
           try {
      const { id } = req.params;
      const todos = await readDb("todos");
      const idx = todos.findIndex(todo => todo.id == id);

      if (idx === -1) {
        return res.status(404).json({ message: "Todo not found", status: 404 });
      }

      todos[idx] = { ...todos[idx], ...req.body };
      await writeDb("todos", todos);
    
      return res.json({ message: "Todo successfully updated", status: 200 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }


    },
     async CREATE_TODO(req, res) {
    try {
      let newTodo = req.body;
      const todos = await readDb("todos");

      newTodo = { id: todos.length ? todos.at(-1).id + 1 : 1, ...newTodo };
      todos.push(newTodo);

      await writeDb("todos", todos);
      return res.status(201).json({ message: "Todo successfully created", status: 201 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }
  },

       async DELETE_TODO(req, res){
        try {
      let todos = await readDb("todos");
      let { id } = req.params;
      let findtodo = todos.find(todo => todo.id == id);
      if (!findtodo) throw new ClientError("todo not found", 404);
      let filtertodo = todos.filter(todo => todo.id != id);
      await writeDb("todos", filtertodo);
      return res.json({ message: " successfully deleted !", status: 200 });
    } catch (err) {
      return globalError(err, res);
    }

    },
       async GET_TODO(req, res){
         try {
            let {id} = req.params
            let todos = await readDb("todos")
            let findtodo = todos.find(todo => todo.id == id)
            if(!findtodo) throw new ClientError("todo not found", 400)
            
            return res.json(findtodo)
         } catch (err) {
            return globalError(err, res);
            
         }

    },

}