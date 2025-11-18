import path from 'path'
import { promises as fs } from 'fs'

export default async function handler(req, res) {
  const { id } = req.query
  const p = path.join(process.cwd(), 'data', 'products.json')
  const content = await fs.readFile(p, 'utf8')
  const products = JSON.parse(content)
  const prod = products.find(x => x.id === id)
  if (!prod) return res.status(404).json({error: 'Not found'})
  res.status(200).json(prod)
}
