import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientDist = path.resolve(__dirname, '../client/dist')

app.use(cors())
app.use(express.json())

const products = [
  {id:1,name:'Studio Wireless Headphones',category:'Electronics',price:2499,rating:4.8},
  {id:2,name:'Everyday Ceramic Mug Set',category:'Home & Living',price:899,rating:4.7},
  {id:3,name:'Minimal Leather Sneakers',category:'Fashion',price:2199,rating:4.9},
  {id:4,name:'Smart Fitness Watch Pro',category:'Electronics',price:3299,rating:4.6},
  {id:5,name:'Soft Knit Throw Blanket',category:'Home & Living',price:1599,rating:4.8},
  {id:6,name:'Everyday Carry Backpack',category:'Fashion',price:1899,rating:4.7},
  {id:7,name:'Pour-over Coffee Kit',category:'Home & Living',price:1299,rating:4.9},
  {id:8,name:'Portable Bluetooth Speaker',category:'Electronics',price:1799,rating:4.5}
]

app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'Verdant Commerce API'}))
app.get('/api/products',(req,res)=>{
  const {category,search,sort='featured'}=req.query
  let result=[...products]
  if(category&&category!=='All products') result=result.filter(p=>p.category.toLowerCase()===String(category).toLowerCase())
  if(search) result=result.filter(p=>p.name.toLowerCase().includes(String(search).toLowerCase()))
  if(sort==='price-low') result.sort((a,b)=>a.price-b.price)
  if(sort==='price-high') result.sort((a,b)=>b.price-a.price)
  if(sort==='rating') result.sort((a,b)=>b.rating-a.rating)
  res.json({count:result.length,products:result})
})
app.post('/api/orders',(req,res)=>{
  const {items,customer}=req.body
  if(!Array.isArray(items)||items.length===0) return res.status(400).json({error:'Your cart is empty.'})
  res.status(201).json({message:'Order received. Connect a payment provider to complete checkout.',orderId:'VD-'+Date.now(),customer:customer||null})
})

app.use(express.static(clientDist))
app.use((req,res,next)=>{
  if(req.method==='GET'&&!req.path.startsWith('/api/')) return res.sendFile(path.join(clientDist,'index.html'))
  next()
})

export default app
