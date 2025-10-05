const express = require('express')
const app = express()
const port = 3000



const mongoose = require('mongoose')
mongoose.connect('mongodb+srv://jayNam:qwer1234@cluster0.mbipcsu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('mongoDB Connect...'))
  .catch(err => console.log(err))


app.get('/', (req, res) => {
  res.send('Hello World! 5000번 누가 쓰는거냐?!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
