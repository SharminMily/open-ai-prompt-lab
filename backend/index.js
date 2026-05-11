const express = require('express')
const app = express()
const port = process.env.ENV_PORT || 5000

app.get('/', (req, res) => {
  res.send('SM Hello World...!!!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
