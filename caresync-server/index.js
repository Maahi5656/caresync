import express, { request, response } from 'express'
import cors from 'cors'
import 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';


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

app.patch('/slot/booked/:id', async(request, response)=>{
    
    const { id } = request.params;
    
    try{
        const result = await slots.updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    status: "booked"
                }
            }
        );

        return response.status(200).json({
            message: "Slot status updated successfully",
            result
        });
    }catch(error){
        console.error("Update Slot Error:", error);

        return response.status(500).json({
            message: "Failed to update slot status"
        });
    }
})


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

app.post('/appointment', async(request, response)=>{
    try{
        const result = await appointments.insertOne(request.body);

        return response.status(201).json({
            message: "Appointment Request Sent To Doctor",
            result
        }) 

    }catch(error){
        console.error("Create Appointment Error:", error);

        return response.status(500).json({
            message: "Failed to create appointment"
        });        
    }
});


app.listen(port,()=>{
    console.log(`server is running to port ${port}`)
});

