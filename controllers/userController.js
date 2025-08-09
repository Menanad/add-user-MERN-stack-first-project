const User = require("../models/addUserSchema")
var moment = require('moment');
const countriesdata = require('../views/components/data/countrydata.json');
const getAllUsers  = async (req, res) => {

    await User.find()
        .then((users) => {
            res.render('index', { data: users, moment: moment })
        })
        .catch((err) => {
            console.log(err)
        })

}

const viewUser = (req, res) => {
    const { id } = req.params
    User.findById(id)
        .then((result) => {
            res.render('user/view', { data: [result], moment: moment })
        }).catch((err) => {
            console.log(err)
            res.end()
        })


}

const editUser = async (req, res) => {
    const { id } = req.params
    await User.findById(id)
        .then((user) => {
            res.render('user/edit', { user: [user], countriesdata: countriesdata })
        }).catch((err) => {
            console.log(err)
        })

}

const deleteUser = async (req, res) => {
    const { id } = req.params
    await User.findByIdAndDelete(id)
        .then(() => {
            res.redirect("/")
        }).catch((err) => {
            console.log(err)
        })

}
const postEditUser =async (req, res) => {
    const { id } = req.params
    await User.updateOne({ _id: id }, req.body)
        .then(() => {
            res.redirect("/")
        }).catch((err) => {
            console.log(err)
        })

}

const searchUser =(req, res) => {
    const {search} = req.body
    User.find({$or:[{firstName:search},{lastName:search}]})
    .then((result) => {
        res.render('user/search',{array:result , name:search})
    }).catch((err) => {
        console.log(err)
    })
     
    
}
module.exports = {getAllUsers,viewUser,editUser ,deleteUser,postEditUser,searchUser}