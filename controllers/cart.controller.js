import { Cart } from "../models/Cart.js"


export const createCart = async (req, res) => {
    try {
        const newCart = await Cart.create(req.body)

        res.status(201).json({
            ok: true,
            msg: "Carrito creado correctmente",
            cart: newCart
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: "Error del servidor al crear el carrito"
        })
        
    }
}