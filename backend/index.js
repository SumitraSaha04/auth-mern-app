const express = require("express");
const app = express();
const bodyParser = require("body-parser"); 
const cors = require("cors");
const TodoModel = require("./models/todo");
const { validAuthentication } = require("./middlewares/ensureValidation");
const jwt = require("jsonwebtoken");

require("dotenv").config();
require("./models/db");
const auth = require("./routes/auth");
const productRouter = require("./routes/productRouter");
const { appValidation } = require("./middlewares/authvalidation");

const PORT = process.env.PORT || 8080;
const cookieParser = require("cookie-parser");
app.use(cookieParser());

// middleware--to read req body
app.use(bodyParser.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/auth", auth);

app.use("/", (req, res, next) => {
  console.log("-----req-params", req.params);
  console.log("-----req-body", req.body);
  console.log("-----req-headers", req.headers);
  next();
});

app.get("/todo/:user_id", validAuthentication, async (req, res) => {
  const { user_id } = req.params;

  // only return tasks of logged-in user
  if (req.user?._id.toString() !== user_id) {
    return res.status(403).json({ success: false, message: "Unauthorized" });
  }

  const userTasks = await TodoModel.find({ userId: user_id });
  console.log("------userTasks-----", userTasks);
  res.status(200).json(userTasks);
});

// app.post("/refresh", (req, res) => {
//   const refreshToken = req.cookies["refreshToken"];
//   console.log("---Cookies from /refresh", refreshToken);
//   if (!refreshToken) {
//     return res.status(401).send("Authorization Denied");
//   }
//   try {
//     const decodedInfo = jwt.verify(refreshToken, process.env.JWT_REFRESH_KEY);
//     const accessToken = jwt.sign(
//       { user: decodedInfo.user },
//       process.env.JWT_SECRET_KEY,
//       { expiresIn: "1h" }
//     );
//     res.cookie("accessToken", accessToken, {
//       httpOnly: true,
//       sameSite: "strict",
//       secure: false,
//     });
//     res.status(200).json({ success: true }); 
//   } catch (err) {
//     return res.status(400).json({ success: false, message: "Bad Request" });
//   }
// });

app.post("/todo", validAuthentication, async (req, res) => {
  try {
    console.log("-----POST/TODO-------headers--------", req.headers);
    console.log("-----POST/TODO-------body--------", req.body);

    const tasks = req.body;//read a book from frontend req body

    console.log("----req from post route---",req);
    console.log("--------------req.user", req?.user);// getting from ensureValidation middleware
//     --------------req.user {
//   email: 'Annanya@gmail.com',
//   _id: '68b7dd58ade6dc0d15a1ffb2',
//   iat: 1756880232,
//   exp: 1756880292
// }

    const payload = {
      name: tasks?.name,
      isCompleted: tasks?.isCompleted ?? false,
      userId: req?.user?._id,//from middleware req.user
    };
    const newTask = await TodoModel.create(payload);//created a new task in db
    res.status(201).json({ 
      message: "Successfully added todo",
      success: true,
      task: newTask,//sent the task to frontend
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal Error" });
  }
});

app.patch("/todo/:id", validAuthentication, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedTask = await TodoModel.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (updatedTask) {
      res.status(200).json({ 
        message: "Data Updated Successfully",
        task: updatedTask,
        success: true,
      });
    } else {
      res.status(404).json({ success: false, message: "Task Not Found" });
    }
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      err,
    });
  }
});

app.delete("/todo/:id", validAuthentication, async (req, res) => {
  try {
    const { id } = req.params;//:id is from frontend

    const task = await TodoModel.findById(id);//gives the document by id

    if (task) {
      await TodoModel.deleteOne({ _id: id });//delete the id
      res.status(200).json({ 
        message: "Data Deleted successfully",
        success: true,
      });
    } else {
      res.status(404).json({ success: false, message: "Task Not Found" });
    }
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      err,
    });
  }
});

app.post("/logout",(req,res)=>{
  res.clearCookie("accessToken",{path:'/'});
    res.clearCookie("refreshToken",{path:'/'});
    return res.status(200).json({message:"Logout Successful",success:true});

});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
