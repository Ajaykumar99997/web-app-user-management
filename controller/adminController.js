const adminModel = require('../model/adminModel')
const bycrypt = require('bcrypt')
const userModel = require('../model/userModel')

const loadLogin = async (req,res) => {
    res.render('admin/login')
}

const login = async (req,res) => {
    try {
        const {email,password} = req.body

        const admin = await adminModel.findOne({email})

        if(!admin) return res.render('admin/login',{message:'Invalid credentials'})

        const isMatch = await bycrypt.compare(password, admin.password)

        if(!isMatch) return res.render('admin/login',{message:'Invalid credentials'})

        req.session.admin = admin

        res.redirect('/admin/dashboard')

    }catch(error){
        res.send(error)
    }
}

const loadDashboard = async (req,res) => {
    try {
    const admin = req.session.admin;
    if (!admin) return res.redirect('/admin/login');

    const users = await userModel.find({});

    const message = req.session.message || '';
    delete req.session.message; 

    res.render('admin/dashboard', { users, message });
  } catch (error) {
    console.log(error);
  }
}

const editUser = async (req,res) => {
    try {
        const {id,username,email,password} = req.body

        const hashedPassword = await bycrypt.hash(password,10)

        const user = await userModel.findOneAndUpdate({_id:id},{$set:{username,email,password:hashedPassword}})

        req.session.message = 'User updated successfully';

       res.redirect('/admin/dashboard')

       
    } catch (error) {
        console.log(error)
    }
}

const deleteUser = async (req,res) => {
    try {

        const {id} = req.params

        const user = await userModel.findOneAndDelete({_id:id})

        req.session.user = null

        req.session.message = 'User deleted successfully';

        res.redirect('/admin/dashboard')

    } catch (error) {
        console.log(error)
    }

}

const addUser = async (req,res) => {
try {
    const {username,email,password} = req.body
    const user = await userModel.findOne({ email });
    if (user) {
        req.session.message = "User already exists";
        return res.redirect("/admin/dashBoard");
    }

    const hashedPassword = await bycrypt.hash(password, 10)

    const newUser = new userModel({
        username,
        email,
        password:hashedPassword
    })

    await newUser.save()

    req.session.message = 'User added successfully';

    res.redirect('/admin/dashboard')
    
} catch (error) {
    console.log(error)
}
}

const logout = async (req,res) => {
    req.session.admin = null

    res.redirect('/admin/login')
}

module.exports = {loadLogin, login, loadDashboard, editUser, deleteUser, addUser, logout}