import express, { response } from 'express'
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

app.get('/', (request, response)=>{
    response.send({message: "Server is running fine..."});
});

// Users
app.get('/user/:userType', async(request, response)=>{
    const { userType } = request.params;
    const result = await users.find({ userType: userType }).toArray();

    response.send(result);
});

app.get('/user/status/departments', async(request, response)=>{
    try{
        const result = await users.aggregate([
            {
                $match: {
                    userType: "operator",
                    status: "approved"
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
                    doctor: {
                        $first: "$$ROOT"
                    }

                }
            },
            {
                $replaceRoot: {
                    newRoot: "$doctor"
                }
            }
        ]).toArray();

        response.status(200).json(result);

    }catch(error){
        console.error(error);

        res.status(500).send({
            message: "Failed to fetch pending doctors"
        });        
    }
})

app.patch('/user', async(request, response)=>{
    try {
        const { userId, image, specialization, certificate_url, department, clinic, address } = request.body;

        if (!userId) {
            return response.status(400).json({ message: "User ID is required" });
        }

        const updateData = { image };

        if (specialization !== undefined) {
            updateData.specialization = specialization;
            updateData.certificate_url = certificate_url;
            updateData.department = department;
            updateData.clinic = clinic;
            updateData.address = address;
        }

        const result = await users.updateOne( { _id: new ObjectId(userId) },{
                $set: updateData
            }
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

app.get('/user/operator/:id', async(request, response)=>{
    try{
        const id =  request.params.id

        const result = await users.findOne({_id: new ObjectId(id)});

        if(!result){
            return response.status(404).send({
              message: 'User not found',
            });            
        }
        response.status(200).send(result);
    }catch(error){
        console.error(error);

        response.status(500).send({
            message: 'Failed to fetch customer information',
        });
    }
});

app.patch('/user/operator/:id', async(request, response)=>{
    try{
        const { id } = request.params;
        const updateData = request.body;
        const result = await users.updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        response.json({
            message: 'Doctor Item Updated Successfully',
            result,
        });
    }catch(error){
        console.error(error);

        response.status(500).send({
            message: 'Failed to update doctor information',
        });        
    }
});

////

// Slot
app.get('/slot/:id', async(request, response)=>{
    try{
        const id = request.params.id;
        const getSlots = slots.find({ userId : id });
        const result = await getSlots.toArray();

        response.status(200).send(result);
    }catch(error){
        console.log(error);

        response.status(500).send({
          message: error
        });
    }
});

app.post('/slot', async(request, response)=>{
    const slotItem = request.body;
    const result = slots.insertOne(slotItem);

    return response.json(result);
}); 

app.patch('/slot/:id', async(request, response)=>{
    const { id } = request.params;
    const updateData = request.body;


    const result = await slots.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
    );
    
    response.json({
        message: 'Menu Item Updated Successfully',
        result,
    });

});

app.delete('/slot/:id', async(request, response)=>{
    const result = await slots.deleteOne({_id: new ObjectId(id)});

    response.json({
        message: "Slot Item Deleted Successfully",
        result
    });
});

//

app.listen(port,()=>{
    console.log(`server is running to port ${port}`)
});

