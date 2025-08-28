const express = require("express");
const cors = require("cors");
const controller = require("./controller");

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/profileDatas", (req, res) => {
    controller.getProfileData(req.query)
    .then(response => {
        res.send(response);
    })
    .catch(error => 
        res.send(error)
    )
});

app.get("/users", (req, res) => {
    controller.getAllData()
    .then(response => {
        res.send(response);
    })
    .catch(error => 
        res.send(error)
    )
});

app.post("/addProfileData",(req, res) => {
    controller.addProfileData(req.body)
    .then(response => {
        
        res.send(response);
    })
    .catch(error => 
        console.log(error)
    )
});

app.delete("/deleteProfileData", (req, res) => {
    controller.deleteProfileData(req.body)
    .then(response => {
        res.send(response);
    })
    .catch(error => 
        res.send(error)
    )
});

module.exports = app;