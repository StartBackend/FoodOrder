import orderModel from "../models/orderModel.js";  
import userModel from "../models/userModel.js";
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SCRETKEY);
// plcaeing order routes


const placeOrder = async (req, res) => {
    try {
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        });
        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

        // ✅ Fix: add `item` parameter to .map() callback
        const line_items = req.body.items.map((item) => ({
            price_data: {
                currency: "inr",
                product_data: {
                    name: item.name       // ✅ Fix: was `items.name`
                },
                unit_amount: item.price * 100  // ✅ Fix: was `items.price`
            },
            quantity: item.quantity            // ✅ Fix: was `items.quantity`
        }));

        line_items.push({
            price_data: {
                currency: "inr",
                product_data: {
                    name: "Delivery Charges"
                },
                unit_amount: 2 * 100 * 80  // 
            }
        });

        const session = await stripe.checkout.sessions.create({
            line_items: line_items,
            mode: "payment",
            success_url: `${process.env.CLIENT_URL}/verifyPayment?success=true&orderId=${newOrder._id}`,  // ✅ Pass orderId
            cancel_url: `${process.env.CLIENT_URL}/verifyPayment?success=false&orderId=${newOrder._id}`
        });

        // ✅ Fix: was missing — must send response back to client
        res.json({ success: true, session_url: session.url });

    } catch (error) {
        console.log(error);  // ✅ Fix: empty catch block swallowed all errors silently
        res.json({ success: false, message: "Error placing order" });
    }
};

///what is webhooks 
const verifyOrder=async (req,res) => {
    const {orderId,success}=req.body
    try {
        if(success=="true")
        {
            await orderModel.findByIdAndUpdate(orderId,{payment:true})
            res.json({success:true,message:"paid"})
        }
        else{
           await orderModel.findByIdAndDelete(orderId)
           res.json({success:false,message:"Not paid"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
    
}

export { placeOrder,verifyOrder };