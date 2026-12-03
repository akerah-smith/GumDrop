import express from 'express'
import { config } from './config.ts'

const app = express()

// Parse JSON request bodies (needed by the POST routes later tickets will add).
app.use(express.json())

// Health check: lets you (and the frontend) confirm the server is up.
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.listen(config.port, () => {
  console.log(`GumDrop backend listening on http://localhost:${config.port}`)
})
