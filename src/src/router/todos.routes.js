
const { Router } = require("express");
const todosController = require("../controller/todos.controller");
const todosRouter = Router();


todosRouter.get("/all", todosController.GET_TODOS);

todosRouter.route("/:id")
.put(todosController.UPDATE_TODO)
.delete(todosController.DELETE_TODO)
.get(todosController.GET_TODO);


todosRouter.post("/create", todosController.CREATE_TODO);

module.exports = todosRouter