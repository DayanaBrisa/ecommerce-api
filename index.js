
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import cartRoutes from './routes/cart.routes.js'
import checkoutRoutes from './routes/checkout.routes.js'
import imagesRoutes from './routes/images.routes.js'
import messagesRoutes from './routes/messages.routes.js'
import productsRoutes from './routes/products.routes.js'

import path from 'path';

import { dbConection } from './database/dbConection.js'

dotenv.config()

const api = express()

dbConection()

api.use(cors())
api.use(express.json())


api.use('/images', express.static(path.join(process.cwd(), 'temp', 'images')));


api.use('/api/cart', cartRoutes)
api.use('/api/checkout', checkoutRoutes)
api.use('/api/messages', messagesRoutes)
api.use('/api/products', productsRoutes)


api.use('/api/images', imagesRoutes)

api.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})