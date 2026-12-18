import express, { response } from 'express'
import cors from 'cors'
import 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';


const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

const client = new MongoClient(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.jin1a.mongodb.net/`)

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

app.get('/', (request, response)=>{
    response.send({message: "Server is running fine..."});
})

app.listen(port,()=>{
    console.log(`server is running to port ${port}`)
});

