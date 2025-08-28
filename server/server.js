import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

app.get('/health', (req,res)=> res.json({ ok: true, uptime: process.uptime() }))
app.get('/', (req,res)=> res.send('ForeverDocs server is live. No API endpoints required.'))

const port = process.env.PORT || 8080
app.listen(port, ()=> console.log(`Server listening on ${port}`))
