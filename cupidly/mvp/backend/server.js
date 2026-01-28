const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

let posts = [
  { id: 1, author: "Alice", content: "J’adore débattre d’idées." },
  { id: 2, author: "Bob", content: "La philosophie me passionne." }
]

app.get('/api/posts', (req, res) => {
  res.json(posts)
})

app.post('/api/posts', (req, res) => {
  const { author, content } = req.body
  const newPost = { id: posts.length + 1, author, content }
  posts.push(newPost)
  res.status(201).json(newPost)
})

app.listen(5000, () => console.log("Backend running on port 5000"))