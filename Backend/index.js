const express = require("express");
const cors = require("cors");
const pool = require("./utils/connectDB.js");

require("dotenv").config();

const app = express();

const port = process.env.PORT || 5000;
//middleware
app.use(cors());
app.use(express.json());

//ROUTES//

//create a todo
app.post("/todos", async (req, res) => {
  try {
    const { description } = req.body;

    const data = await pool.query(
      "INSERT INTO todo (description) VALUES($1) RETURNING *",
      [description],
    );
    res.json({message:"The new Todo added successfully"})
  } catch (error) {
    console.error(error.message);
  }
});

//get all todo
app.get("/todos", async (req, res) => {
  try {
    const alltodo = await pool.query("SELECT * FROM todo");
    if (!alltodo.rows.length === 0) {
      return res.status(404).json({ message: "No todos found" });
    }
    res.json(alltodo.rows);
  } catch (error) {
    console.error(error.message);
    res.json(500).json({ message: "server error" });
  }
});
// get a todo
app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const getOneTodo = await pool.query(
      "SELECT * FROM todo WHERE todo_id = $1",
      [id],
    );
    if(getOneTodo.rows.length === 0){
        return res.status(404).json({message:"the user with this id not found"})
    }
    res.json(getOneTodo.rows[0]);
  } catch (error) {
    console.error(error.message);
  }
});

//update a todo
app.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description } = req.body;
    console.log(description);
    const updateTodo = await pool.query(
      "UPDATE todo SET description = $1 WHERE todo_id = $2 RETURNING *",
      [description, id],
    );
    if (updateTodo.rowCount === 0) {
      return res.status(404).json({ message: "this id not found" });
    }
    res.json({ message: "the user update success", data: updateTodo.rows[0] });
  } catch (error) {
    console.error(error.message);
    res.json({ message: "server error" });
  }
});
//delete a todo
app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleteTodo = await pool.query("DELETE FROM todo WHERE todo_id = $1", [
      id,
    ]);
    res.json({ message: "the todo deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.json({ message: "the server error" });
  }
});
app.listen(port, () => {
  console.log("app listend to port 5000");
});
