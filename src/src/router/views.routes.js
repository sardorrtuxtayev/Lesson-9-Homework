const { Router } = require("express")
const viewsController = require("../controller/views.controller")

const viewsRouter = Router()


viewsRouter.get("/", viewsController.ALL_TODOS)

viewsRouter.post("/add", viewsController.CREATE_TODO)







module.exports = viewsRouter