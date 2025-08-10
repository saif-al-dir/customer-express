const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use(express.static('public'));

var methodOverride = require('method-override')
app.use(methodOverride('_method'))
const allRoutes = require('./routes/allRoutes')
const addUserRoute = require('./routes/addUser')

// cookie-parser
var cookieParser = require('cookie-parser')
app.use(cookieParser())
app.use(express.json())

require('dotenv').config()



mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`http://localhost:${PORT}/`);
        })
    })
    .catch((err) => { console.log(err); });


app.use(allRoutes)
app.use("/user/add.html", addUserRoute)
