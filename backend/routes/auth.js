//taken the logic from the controllers
const {signup} = require('../controllers/authControllers');
const {login}=require("../controllers/authControllers");

//taken validation from the middlewares
const { signupValidation, loginValidation } = require('../middlewares/authvalidation');

//all the routes are written here
const router=require('express').Router();

router.post('/login',loginValidation,login);//if loginValidation is valid then only login route is rendered
router.post('/signup', signupValidation,signup);




module.exports=router;//all the routes are exported