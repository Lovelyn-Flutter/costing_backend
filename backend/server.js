const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const connectDB = require(
  './config/db'
)

const quotationRoutes = require(
  './routes/quotationRoutes'
)

dotenv.config()

const app = express()

connectDB()

app.use(cors())

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message:
      'ValidPoint Solutions API running successfully',
  })
})

app.use(
  '/api/quotations',
  quotationRoutes
)

const PORT =
  process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  )
})