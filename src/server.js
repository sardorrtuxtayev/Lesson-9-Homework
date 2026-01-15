require("dotenv").config();
const express = require("express");
const path = require("path");
const viewsRouter = require("./router/views.routes");
const todosRouter = require("./router/todos.routes");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.static("public"));
app.use(express.static( path.join(process.cwd(), "public")));


app.use( viewsRouter)

app.use("/api/todos", todosRouter)



const PORT  = process.env.PORT ||  3000;
app.listen(PORT, () => console.log(`Server  is  running on ${PORT}- PORT`));