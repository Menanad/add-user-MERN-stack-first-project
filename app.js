const express = require('express');
const mongoose = require('mongoose');
const connectLivereload = require("connect-livereload");

const router = require('./roures/allroutes');

// var methodOverride = require('method-override')
// app.use(methodOverride('_method'))

// run server
const app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))
app.set('view engine', 'ejs');

const port =process.env.PORT || 5230;

// get pages





// auto refresh
const path = require("path");
const livereload = require("livereload");
const addUserRouter = require('./roures/adduser');
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));



app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
        liveReloadServer.refresh("/");
    }, 100);
});







// app.post("/", (req, res) => {
//     console.log(req.body)
//     const mydata = new Mydata(req.body)
//     mydata.save().then(() => {
//         res.end("<h1>sended successfully</h1>")
//     }).catch((err) => {
//         console.log(err)
//     })

// })

// post pages








app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})

// connect database
mongoose.connect("mongodb+srv://menanady7049:65x2RNpIEuKRwQBu@cluster0.u83m0hq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => {
        console.log("conected successfully");
    })
    .catch((err) => {
        console.log(err)
    }
)

app.use( router)    
app.use('/user',addUserRouter)    