const mongoose = require("mongoose")

const connect = ()=>{
    mongoose.connect("mongodb+srv://neharika_ecommerce:neharika21@cluster0.oxhjtxd.mongodb.net/?appName=Cluster0")
    .then(()=>{
        console.log("database connected");
    })
    .catch((err)=>{
        console.log(err);
    })
}

module.exports = connect