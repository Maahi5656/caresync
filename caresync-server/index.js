import express, { request, response } from 'express'
import cors from 'cors'
import 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';
import { jwtVerify, createRemoteJWKSet } from 'jose';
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
  throw new Error('BETTER_AUTH_URL is missing from backend .env');
}

const JWKS = createRemoteJWKSet(new URL(`${BETTER_AUTH_URL}/api/auth/jwks`));

const connectClient = await connectToMongoDB();
const database = connectClient.db("caresync");

const users = database.collection("user");
const slots = database.collection("slot");
const appointments = database.collection("appointment");
const payments = database.collection("payments");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const CLIENT_URL = process.env.CLIENT_URL;

// custom middleware
const verifyToken = async (request, response, next) => {  
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      response.send({ status: 401, message: 'Unauthorized' });
      return;
    }

    const token = authHeader.split(' ')[1];

    // Verify Better Auth JWT
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: BETTER_AUTH_URL,
      audience: BETTER_AUTH_URL,
      algorithms: ['EdDSA'],
    });

    // Get authenticated user ID
    const userId = payload.sub;

    if (!userId || !ObjectId.isValid(userId)) {
      return response.status(401).send({
        message: 'Invalid token payload',
      });
    }
    // Find user in MongoDB
    const user = await users.findOne({
      _id: new ObjectId(userId),
    });

    if (!user) {
      return response.status(401).send({
        message: 'User not found',
      });
    }

    request.user = user;
    next();
  } catch (error) {
    console.error('JWT Verification Error:', error.message);
    return response.status(401).send({ message: 'Invalid or expired token' });
  }
};

const verifyOperator = async (request, response, next) => {
    if (request.user.userType !== 'operator') {
        response.status(403).send({ message: 'Forbidden' });
        return;
    }
  next();
};

const verifyPatient = async (request, response, next) => {
    if (request.user.userType !== 'patient') {
        response.status(403).send({ message: 'Forbidden' });
        return;
    }
  next();
};

const verifyAdmin = async (request, response, next) => {
    if (request.user.userType !== 'admin') {
        response.status(403).send({ message: 'Forbidden' });
        return;
    }
    next();
};  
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

app.get('/user/patient/:id', async(request, response)=>{
    try{
        const patient = await users.findOne({_id: new ObjectId(id)});

        if (!patient) {
            return response.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        return response.status(200).json({
            success: true,
            data: patient
        });

    }catch(error){
        console.error("Doctor Fetch Error:", error);

        return response.status(500).json({
            success: false,
            message: "Failed to user data"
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
// app.post('/create-checkout-session', async (request, response) => {
//     try {
//         const { patient_name, doctor_name, start_time, end_time, mode, slot_id, patient_id, appointment_status, medical_issue } = request.body;

//         if (!ObjectId.isValid(slot_id) || !patient_id) {
//             return response.status(400).json({ message: "Invalid booking details" });
//         }

//         // Read the slot from the database so nobody can change the price in the browser
//         const slot = await slots.findOne({ _id: new ObjectId(slot_id) });

//         if (!slot || slot.status !== "available") {
//             return response.status(400).json({ message: "This slot is no longer available" });
//         }
//         if (slot.userId === patient_id) {
//             return response.status(400).json({ message: "You cannot book your own slot" });
//         }

//         const session = await stripe.checkout.sessions.create({
//             mode: "payment",
//             line_items: [{
//                 price_data: {
//                     currency: "bdt",
//                     product_data: {
//                         name: `Consultation on ${slot.date} (${slot.start_time} - ${slot.end_time})`
//                     },
//                     unit_amount: Math.round(Number(slot.consultation_fee) * 100) // in poisha
//                 },
//                 quantity: 1
//             }],
//             metadata: {
//                 slot_id,
//                 patient_id,
//                 medical_issue: medical_issue.slice(0, 500) // Stripe's limit
//             },
//             success_url: `${CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
//             cancel_url: `${CLIENT_URL}/doctor/${slot.userId}`
//         });

//         return response.status(200).json({ url: session.url });

//     } catch (error) {
//         console.error("Checkout Error:", error);
//         return response.status(500).json({ message: "Could not start payment" });
//     }
// });
app.post('/create-checkout-session', async (request, response) => {
    try {
        const {
            slot_id,
            patient_id,
            medical_issue
        } = request.body;

        if (!ObjectId.isValid(slot_id) || !patient_id) {
            return response.status(400).json({
                message: "Invalid booking details"
            });
        }

        const slot = await slots.findOne({
            _id: new ObjectId(slot_id)
        });

        if (!slot || slot.status !== "available") {
            return response.status(400).json({
                message: "This slot is no longer available"
            });
        }

        if (slot.userId === patient_id) {
            return response.status(400).json({
                message: "You cannot book your own slot"
            });
        }

        const doctor = await users.findOne({
            _id: new ObjectId(slot.userId)
        });

        const patient = await users.findOne({
            _id: new ObjectId(patient_id)
        });

        if (!doctor || !patient) {
            return response.status(404).json({
                message: "Patient or doctor not found"
            });
        }

        const appointmentData = {
            patient_id,
            doctor_id: slot.userId,
            slot_id,
            patient_name: patient.name,
            patient_email: patient.email,
            patient_contact: patient.contactNumber,
            doctor_name: doctor.name,
            appointment_date: slot.date,
            start_time: slot.start_time,
            end_time: slot.end_time,
            consultation_mode: slot.consultation_mode,
            medical_issue: (medical_issue || "").slice(0, 500),
            appointment_status: "pending"
        };

        const session = await stripe.checkout.sessions.create({
            mode: "payment",

            line_items: [{
                price_data: {
                    currency: "bdt",
                    product_data: {
                        name: `Consultation with ${doctor.name}`,
                        description: `${slot.date} (${slot.start_time} - ${slot.end_time})`
                    },
                    unit_amount: Math.round(
                        Number(slot.consultation_fee) * 100
                    )
                },
                quantity: 1
            }],

            metadata: {
                ...appointmentData
            },

            success_url: `${CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,

            cancel_url: `${CLIENT_URL}/doctor/${slot.userId}`
        });

        return response.status(200).json({
            url: session.url
        });

    } catch (error) {
        console.error("Checkout Error:", error);

        return response.status(500).json({
            message: "Could not start payment"
        });
    }
});

// STEP B: after payment, check with Stripe and then book

app.post('/confirm-payment', async (request, response) => {
    try {
        const { session_id } = request.body;

        if (!session_id) {
            return response.status(400).json({
                message: "Session ID is required"
            });
        }

        // Retrieve the session directly from Stripe
        const session = await stripe.checkout.sessions.retrieve(session_id);

        if (session.payment_status !== "paid") {
            return response.status(400).json({
                message: "Payment not completed"
            });
        }

        // Check if appointment already exists
        const existingAppointment = await appointments.findOne({
            stripe_session_id: session.id
        });

        if (existingAppointment) {
            return response.status(200).json({
                message: "Your appointment is already booked"
            });
        }

        // Extract ALL appointment information from Stripe metadata
        const {
            slot_id,
            patient_id,
            doctor_id,
            patient_name,
            patient_email,
            patient_contact,
            doctor_name,
            appointment_date,
            start_time,
            end_time,
            consultation_mode,
            medical_issue
        } = session.metadata;

        if (!ObjectId.isValid(slot_id) || !ObjectId.isValid(patient_id)) {
            return response.status(400).json({
                message: "Invalid appointment information"
            });
        }

        // Atomically book the slot
        const slot = await slots.findOneAndUpdate(
            {
                _id: new ObjectId(slot_id),
                userId: doctor_id,
                $or: [
                    { status: "available" },
                    { status: "booked", booked_session: session.id }
                ]
            },
            {
                $set: {
                    status: "booked",
                    booked_session: session.id
                }
            },
            {
                returnDocument: "after"
            }
        );

        // If another patient booked the slot first, refund payment
        if (!slot) {
            await stripe.refunds.create(
                {
                    payment_intent: session.payment_intent
                },
                {
                    idempotencyKey: `refund-${session.id}`
                }
            );

            return response.status(409).json({
                message: "Sorry, this slot was just taken. Your payment has been refunded."
            });
        }

        // Save appointment information
        await appointments.updateOne(
            {
                stripe_session_id: session.id
            },
            {
                $setOnInsert: {
                    stripe_session_id: session.id,

                    patient_id,
                    patient_name,
                    patient_email,
                    patient_contact,

                    doctor_id,
                    doctor_name,

                    slot_id,
                    appointment_date,
                    start_time,
                    end_time,
                    consultation_mode,

                    medical_issue,

                    appointment_status: "pending",

                    payment_status: "paid",
                    amount: session.amount_total / 100,
                    payment_intent: session.payment_intent,

                    created_at: new Date()
                }
            },
            {
                upsert: true
            }
        );

        return response.status(200).json({
            message: "Appointment Request Sent To Doctor"
        });

    } catch (error) {
        console.error("Confirm Payment Error:", error);

        return response.status(500).json({
            message: "Could not confirm payment"
        });
    }
});


// Appointment
app.get('/appointment/doctor/:doctorId', async(request, response)=>{
    const { doctorId } = request.params;

    try{
        const result = await appointments.find({ doctor_id:doctorId }).toArray();

        return response.status(200).json({
            success: true,
            data: result    
        });
    }catch(error){
        console.error("Create Appointment Error:", error);

        return response.status(500).json({
            message: "Failed to get appointment"
        });          
    }
});

app.get('/appointment/user/:userId/doctor/:doctorId', async(request, response)=>{

    const { userId, doctorId } = request.params;

    try{
        const result = await appointments.find({ patient_id:userId, doctor_id: doctorId }).toArray(); 

        return response.status(200).json({
            success: true,
            data: result    
        });
    }catch(error){
        console.error("Create Appointment Error:", error);

        return response.status(500).json({
            message: "Failed to get appointment"
        });         
    }
});



app.listen(port,()=>{
    console.log(`server is running to port ${port}`)
});

