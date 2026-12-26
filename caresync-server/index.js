import express, { request, response } from 'express'
import cors from 'cors'
import 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';
import Stripe from 'stripe'

// const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

const client = new MongoClient(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.jin1a.mongodb.net/`);

export async function connectToMongoDB(){
    try{
        await client.connect();
        console.log("You Are Successfully Connected To MongoDB");
        return client;        
    }catch(error){
        console.log(error); 
    }
}

const BETTER_AUTH_URL = process.env.BETTER_AUTH_URL;

if (!BETTER_AUTH_URL) {
    throw new Error("BETTER_AUTH_URL is missing from backend .env");
}

const connectClient = await connectToMongoDB();
const database = connectClient.db("caresync");

const users = database.collection("user");
const slots = database.collection("slot");
const appointments = database.collection("appointment");
const payments = database.collection("payments");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const CLIENT_URL = process.env.CLIENT_URL;

/* =====================================
   GENERAL ROUTES
===================================== */

app.get('/', (request, response) => {
    response.status(200).json({
        message: "Server is running fine..."
    });
});


/* =====================================
   USER GET ROUTES
   SPECIFIC ROUTES FIRST
===================================== */

// 1. Featured doctors by department
app.get('/user/status/departments', async (request, response) => {
    try {
        const result = await users.aggregate([
            {
                $match: {
                    userType: "operator",
                    status: "approved",
                    department: { $exists: true, $ne: null }
                }
            },
            {
                $sort: {
                    createdAt: 1
                }
            },
            {
                $group: {
                    _id: "$department",
                    doctor: { $first: "$$ROOT" }
                }
            },
            {
                $replaceRoot: {
                    newRoot: "$doctor"
                }
            }
        ]).toArray();

        return response.status(200).json(result);

    } catch (error) {
        console.error("Featured Doctors Error:", error);

        return response.status(500).json({
            message: "Failed to fetch featured doctors"
        });
    }
});

/* =====================================
   USER UPDATE ROUTES
===================================== */

// 5. Update user profile
app.patch('/user', async (request, response) => {
    try {
        const {
            userId,
            image,
            specialization,
            certificate_url,
            department,
            clinic,
            address
        } = request.body;

        if (!userId || !ObjectId.isValid(userId)) {
            return response.status(400).json({
                message: "Valid User ID is required"
            });
        }

        const updateData = { image };

        if (specialization !== undefined) {
            Object.assign(updateData, {
                specialization,
                certificate_url,
                department,
                clinic,
                address
            });
        }

        const result = await users.updateOne(
            { _id: new ObjectId(userId) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return response.status(404).json({
                message: "User not found"
            });
        }

        return response.status(200).json({
            message: "User profile updated successfully",
            result
        });

    } catch (error) {
        console.error("User Update Error:", error);

        return response.status(500).json({
            message: "Failed to update user profile"
        });
    }
});

/* =====================================
   GENERIC USER GET ROUTES
   KEEP THESE LAST
===================================== */

// 3. Users by userType and status
app.get('/user/operators/approved', async (request, response) => {
    try {
        // const { userType, status } = request.params;

        const result = await users.find({
            userType: "operator",
            status: "approved"
        }).toArray();

        return response.status(200).json(result);

    } catch (error) {
        console.error("Users Fetch Error:", error);

        return response.status(500).json({
            message: "Failed to fetch users"
        });
    }
});


// 4. Users by userType
app.get('/user/type/:userType', async (request, response) => {
    try {
        const { userType } = request.params;

        const result = await users.find({userType:userType}).toArray();

        return response.status(200).json(result);

    } catch (error) {
        console.error("Users Fetch Error:", error);

        return response.status(500).json({
            message: "Failed to fetch users"
        });
    }
});

app.get('/user/:userType/status/:status', async(request, response)=>{
    try{
        const { userType, status } = request.params;
        const result = await users.find({ userType:userType, status: status}).toArray();
        
        return response.status(200).json(result);

    }catch(error){
        console.error("Users Fetch Error:", error);

        return response.status(500).json({
            message: "Failed to fetch users"
        });        
    }
});

// 2. Individual doctor by ID
app.get('/user/operator/:id', async(request, response) => {
    try {
        const { id } = request.params;

        if (!ObjectId.isValid(id)) {
            return response.status(400).json({
                success: false,
                message: "Invalid doctor ID"
            });
        }

        const doctor = await users.findOne({_id: new ObjectId(id)});

        if (!doctor) {
            return response.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        return response.status(200).json({
            success: true,
            data: doctor
        });

    } catch (error) {
        console.error("Doctor Fetch Error:", error);

        return response.status(500).json({
            success: false,
            message: "Failed to fetch doctor"
        });
    }
});

// 6. Update individual doctor
app.patch('/user/operator/:id', async (request, response) => {
    try {
        const { id } = request.params;

        if (!ObjectId.isValid(id)) {
            return response.status(400).json({
                message: "Invalid doctor ID"
            });
        }

        const result = await users.updateOne(
            { _id: new ObjectId(id) },
            { $set: request.body }
        );

        if (result.matchedCount === 0) {
            return response.status(404).json({
                message: "Doctor not found"
            });
        }

        return response.status(200).json({
            message: "Doctor updated successfully",
            result
        });

    } catch (error) {
        console.error("Doctor Update Error:", error);

        return response.status(500).json({
            message: "Failed to update doctor information"
        });
    }
});


/* =====================================
   SLOT ROUTES
===================================== */

// 7. Get slots by user ID
app.get('/slot/:id', async (request, response) => {

    const { id } = request.params; 
    try {

        const today = new Date().toISOString().split('T')[0];
        // today.setHours(0, 0, 0, 0);

        const result = await slots.find({userId: id, date: { $gte: today } }).toArray();

        return response.status(200).json({
            success: true,
            data: result    
        });

    } catch (error) {
        console.error("Get Slots Error:", error);

        return response.status(500).json({
            message: "Failed to fetch slots"
        });
    }
});


// 8. Create slot
app.post('/slot', async (request, response) => {
    try {
        const result = await slots.insertOne(request.body);

        return response.status(201).json({
            message: "Slot created successfully",
            result
        });

    } catch (error) {
        console.error("Create Slot Error:", error);

        return response.status(500).json({
            message: "Failed to create slot"
        });
    }
});


// 9. Update slot
app.patch('/slot/:id', async (request, response) => {
    try {
        const { id } = request.params;

        if (!ObjectId.isValid(id)) {
            return response.status(400).json({
                message: "Invalid slot ID"
            });
        }

        const result = await slots.updateOne(
            { _id: new ObjectId(id) },
            { $set: request.body }
        );

        if (result.matchedCount === 0) {
            return response.status(404).json({
                message: "Slot not found"
            });
        }

        return response.status(200).json({
            message: "Slot updated successfully",
            result
        });

    } catch (error) {
        console.error("Update Slot Error:", error);

        return response.status(500).json({
            message: "Failed to update slot"
        });
    }
});

// app.patch('/slot/booked/:id', async(request, response)=>{
    
//     const { id } = request.params;
    
//     try{
//         const result = await slots.updateOne(
//             { _id: new ObjectId(id) },
//             {
//                 $set: {
//                     status: "booked"
//                 }
//             }
//         );

//         return response.status(200).json({
//             message: "Slot status updated successfully",
//             result
//         });
//     }catch(error){
//         console.error("Update Slot Error:", error);

//         return response.status(500).json({
//             message: "Failed to update slot status"
//         });
//     }
// });


// 10. Delete slot
app.delete('/slot/:id', async (request, response) => {
    try {
        const { id } = request.params;

        if (!ObjectId.isValid(id)) {
            return response.status(400).json({
                message: "Invalid slot ID"
            });
        }

        const result = await slots.deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return response.status(404).json({
                message: "Slot not found"
            });
        }

        return response.status(200).json({
            message: "Slot deleted successfully",
            result
        });

    } catch (error) {
        console.error("Delete Slot Error:", error);

        return response.status(500).json({
            message: "Failed to delete slot"
        });
    }
});

// Add Appointment
// app.post('/appointment', async(request, response)=>{
//     try{
//         const result = await appointments.insertOne(request.body);

//         return response.status(201).json({
//             message: "Appointment Request Sent To Doctor",
//             result
//         }) 

//     }catch(error){
//         console.error("Create Appointment Error:", error);

//         return response.status(500).json({
//             message: "Failed to create appointment"
//         });        
//     }
// });

// One payment can create only one appointment
await appointments.createIndex({ stripe_session_id: 1 }, { unique: true, sparse: true });

// STEP A: create the Stripe payment page
app.post('/create-checkout-session', async (request, response) => {
    try {
        const { slot_id, patient_id, medical_issue = "" } = request.body;

        if (!ObjectId.isValid(slot_id) || !patient_id) {
            return response.status(400).json({ message: "Invalid booking details" });
        }

        // Read the slot from the database so nobody can change the price in the browser
        const slot = await slots.findOne({ _id: new ObjectId(slot_id) });

        if (!slot || slot.status !== "available") {
            return response.status(400).json({ message: "This slot is no longer available" });
        }
        if (slot.userId === patient_id) {
            return response.status(400).json({ message: "You cannot book your own slot" });
        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items: [{
                price_data: {
                    currency: "bdt",
                    product_data: {
                        name: `Consultation on ${slot.date} (${slot.start_time} - ${slot.end_time})`
                    },
                    unit_amount: Math.round(Number(slot.consultation_fee) * 100) // in poisha
                },
                quantity: 1
            }],
            metadata: {
                slot_id,
                patient_id,
                medical_issue: medical_issue.slice(0, 500) // Stripe's limit
            },
            success_url: `${CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${CLIENT_URL}/doctor/${slot.userId}`
        });

        return response.status(200).json({ url: session.url });

    } catch (error) {
        console.error("Checkout Error:", error);
        return response.status(500).json({ message: "Could not start payment" });
    }
});

// STEP B: after payment, check with Stripe and then book
app.post('/confirm-payment', async (request, response) => {
    try {
        const { session_id } = request.body;
        const session = await stripe.checkout.sessions.retrieve(session_id);

        if (session.payment_status !== "paid") {
            return response.status(400).json({ message: "Payment not completed" });
        }

        // Page refreshed? The appointment already exists.
        if (await appointments.findOne({ stripe_session_id: session.id })) {
            return response.status(200).json({ message: "Your appointment is booked" });
        }

        const { slot_id, patient_id, medical_issue } = session.metadata;

        // Take the slot only if it is still free (or already taken by this same payment)
        const slot = await slots.findOneAndUpdate(
            {
                _id: new ObjectId(slot_id),
                $or: [{ status: "available" }, { booked_session: session.id }]
            },
            { $set: { status: "booked", booked_session: session.id } },
            { returnDocument: "after" }
        );

        // Someone else paid first, so give the money back
        if (!slot) {
            await stripe.refunds.create(
                { payment_intent: session.payment_intent },
                { idempotencyKey: `refund-${session.id}` }
            );
            return response.status(409).json({
                message: "Sorry, this slot was just taken. Your payment has been refunded."
            });
        }

        await appointments.updateOne(
            { stripe_session_id: session.id },
            {
                $setOnInsert: {
                    patient_id,
                    doctor_id: slot.userId,
                    slot_id,
                    medical_issue,
                    appointment_status: "pending",
                    payment_status: "paid",
                    amount: session.amount_total / 100,
                    payment_intent: session.payment_intent
                }
            },
            { upsert: true }
        );

        return response.status(200).json({ message: "Appointment Request Sent To Doctor" });

    } catch (error) {
        console.error("Confirm Payment Error:", error);
        return response.status(500).json({ message: "Could not confirm payment" });
    }
});



app.listen(port,()=>{
    console.log(`server is running to port ${port}`)
});

