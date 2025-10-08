import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors({ origin: [/^http:\/\/localhost:\d+$/], credentials: false }))

const API_KEY = process.env.MAIL_API_KEY || ''
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || ''
const ADMIN_APP_PASSWORD = process.env.ADMIN_APP_PASSWORD || ''
const MANAGER_EMAIL = process.env.MANAGER_EMAIL || ''
const MANAGER_APP_PASSWORD = process.env.MANAGER_APP_PASSWORD || ''

function transporterForRole(role){
  let user, pass
  if(role === 'Admin') { user = ADMIN_EMAIL; pass = ADMIN_APP_PASSWORD }
  else if(role === 'Manager') { user = MANAGER_EMAIL; pass = MANAGER_APP_PASSWORD }
  else throw new Error('Unsupported role for sending')
  if(!user || !pass) throw new Error('Missing email credentials for role')
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass }
  })
}

app.post('/send', async (req, res)=>{
  try{
    const key = req.header('x-api-key')
    if(!API_KEY || key !== API_KEY) return res.status(401).json({ error: 'Unauthorized' })

    const { role, to, subject, text, html } = req.body || {}
    if(!role || !to || !subject || !(text || html)) return res.status(400).json({ error: 'Invalid payload' })

    const transporter = transporterForRole(role)
    const from = role === 'Admin' ? ADMIN_EMAIL : MANAGER_EMAIL

    const info = await transporter.sendMail({ from, to, subject, text, html })
    return res.json({ ok:true, id: info.messageId })
  }catch(err){
    console.error(err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
})

const port = process.env.PORT || 4000
app.listen(port, ()=> console.log(`Mailer listening on :${port}`))
