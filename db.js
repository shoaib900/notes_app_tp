const mongoose = require("mongoose");

const DBurl = async () => {
    await mongoose.connect(process.env.DB)
        .then(res => console.log("DB is connected..."))
        .catch(error => console.log(error))
}

module.exports = DBurl;