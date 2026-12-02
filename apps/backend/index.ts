import express from "express";
import { prismaClient } from "db/client";

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    "message": "Wassuuuupp"
  })
})

app.get('/users', (req, res) => {
  prismaClient.user.findMany()
    .then(users => {
      res.json(users);
    })
    .catch(err => {
      res.status(500).json({ error: err.message })
    })
})

app.post('/user', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: "Username or Password are required" });
    return;
  }

  prismaClient.user.create({
    data: {
      username, password
    }
  })
    .then(user => {
      res.status(200).json(user)
    })
    .catch(err => {
      res.status(500).json({ error: err.message })
    })
})

app.get('/user/todos', (req, res) => {
  
})

app.post('/user/todos', (req, res) => {
  
})

app.get('/')

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`)
})
