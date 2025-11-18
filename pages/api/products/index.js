import path from 'path'
import { promises as fs } from 'fs'

export default async function handler(req, res) {
  const p = path.join(process.cwd(), 'data', 'products.json')
  const content = await fs.readFile(p, 'utf8')
  const products = JSON.parse(content)
  res.status(200).json(products)
}
