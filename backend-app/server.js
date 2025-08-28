const app = require("./app");
const host = '127.0.0.1';
const port = 3001;
const mongoose = require("mongoose");

const uri = "mongodb+srv://saranga:saranga123@cluster0.vca0q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connect = async () => {
    try{
        await mongoose.connect(uri);
        console.log("Connected to MongoDB");
    }catch(e){
        console.log(e);
    }
};

connect();

const server = app.listen(port, host, () => {
    console.log(`Server is running on ${server.address().port}`);
});