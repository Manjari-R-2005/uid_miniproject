import axios from 'axios'

const BASE_URL = import.meta.env.VITE_MAILER_URL || 'http://localhost:4000'
const API_KEY = import.meta.env.VITE_MAIL_API_KEY || 'wmcemi843nnu3i89u2hr1nj4nfui34985023ujfnr2u3849irofjknmcdksjrh84903owkldfnj'

export async function sendEmail({ role, to, subject, text, html }){
  if(!API_KEY) throw new Error('Missing VITE_MAIL_API_KEY in frontend env')
  const res = await axios.post(`${BASE_URL}/send`, { role, to, subject, text, html }, {
    headers: { 'x-api-key': API_KEY }
  })
  return res.data
}
