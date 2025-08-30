
const express = require("express");
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

// Middleware:
app.use(cors());
app.use(express.json())


const users = [
  { id: 1, name: 'Sabnur', email: 'sabnur@gmail.com' },
  { id: 2, name: 'shila', email: 'shila@gmail.com' },
  { id: 3, name: 'rubina', email: 'rubina@gmail.com' }
]


app.get("/", (req, res) => {
  res.send("Users Management Server");
});

app.get('/users', (req, res) => {
  res.send(users);
})

app.post('/users', (req, res) => {
  console.log('user post method')
  console.log(req.body);
  const newUser = req.body;
  newUser.id = users.length + 1;

  // data added to the database:
  users.push(newUser);
  res.send(newUser);

})


app.listen(3000, () => {
  console.log("✅ Users Management Server started at http://localhost:3000");
});
