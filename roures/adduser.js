const express = require('express')
const User = require('../models/addUserSchema')
const addUserRouter = express.Router()
const countriesdata = require('../views/components/data/countrydata.json');

addUserRouter.get('/add.ejs', (req, res) => {
    res.render('user/add', { countriesdata: countriesdata })
})
addUserRouter.post("/add.ejs", (req, res) => {
    const userData = new User(req.body)
    userData.save()
        .then(() => {
            res.redirect("/")
        })
        .catch((err) => {
            conssole.log(err)
        })
})

module.exports = addUserRouter