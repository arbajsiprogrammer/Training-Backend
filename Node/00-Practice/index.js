// const http = require("http");
// const fs = require("fs");
// // fs.writeFileSync("./log.txt", "");
// const server = http.createServer((req, res) => {
//   // req logging file
//   fs.appendFile(
//     "./log.txt",
//     `${new Date().toString()}...${req.method}...${req.url}\n`,
//     (err) => {
//       if (err) {
//         console.log("error...", err);
//       } else {
//         console.log("Success...");
//       }
//     },
//   );
//   res.end("Hello Node.js...");
// });

// server.listen(8000, () => {
//   console.log("server executing on port http://localhost:8000");
// });

// ~~~~~~~~~~~~~~~~~~~~~~~~~ Express.js ~~~~~~~~~~~~~~~~~~~~~~~~~~~
const express = require("express");

const app = express();
// middleware
// app.use(express.json());
app.use("/", (req, res, next) => {
  console.log("Middleware 01...");
  next();
});
// users dummy data
let users = [
  {
    id: 1,
    firstName: "Arjun",
    lastName: "Sharma",
    email: "arjun.sharma@example.com",
    age: 24,
    gender: "Male",
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 2,
    firstName: "Priya",
    lastName: "Patel",
    email: "priya.patel@example.com",
    age: 22,
    gender: "Female",
    city: "Pune",
    isActive: true,
  },
  {
    id: 3,
    firstName: "Rahul",
    lastName: "Verma",
    email: "rahul.verma@example.com",
    age: 27,
    gender: "Male",
    city: "Delhi",
    isActive: false,
  },
  {
    id: 4,
    firstName: "Sneha",
    lastName: "Joshi",
    email: "sneha.joshi@example.com",
    age: 21,
    gender: "Female",
    city: "Bangalore",
    isActive: true,
  },
  {
    id: 5,
    firstName: "Aman",
    lastName: "Khan",
    email: "aman.khan@example.com",
    age: 29,
    gender: "Male",
    city: "Hyderabad",
    isActive: false,
  },
  {
    id: 6,
    firstName: "Neha",
    lastName: "Yadav",
    email: "neha.yadav@example.com",
    age: 25,
    gender: "Female",
    city: "Chennai",
    isActive: true,
  },
  {
    id: 7,
    firstName: "Rohit",
    lastName: "Mehta",
    email: "rohit.mehta@example.com",
    age: 30,
    gender: "Male",
    city: "Ahmedabad",
    isActive: true,
  },
  {
    id: 8,
    firstName: "Kavya",
    lastName: "Nair",
    email: "kavya.nair@example.com",
    age: 23,
    gender: "Female",
    city: "Kochi",
    isActive: false,
  },
  {
    id: 9,
    firstName: "Vikram",
    lastName: "Singh",
    email: "vikram.singh@example.com",
    age: 28,
    gender: "Male",
    city: "Jaipur",
    isActive: true,
  },
  {
    id: 10,
    firstName: "Anjali",
    lastName: "Desai",
    email: "anjali.desai@example.com",
    age: 26,
    gender: "Female",
    city: "Surat",
    isActive: true,
  },
];

// get all users
app.get("/users", (req, res) => {
  try {
    return res.status(200).json(users);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// get user by ID
app.get("/users/:id", (req, res) => {
  try {
    const id = req.params.id;
    const user = users.filter((user) => user.id == id);
    if (user) {
      return res.status(200).json(user);
    } else {
      return res.status(400).json({ message: "user not found" });
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// add now user (post)
app.post("/users", (req, res) => {
  try {
    const user = req.body;
    // return res.json({ reqBody: user });
    console.log(user);
    if (user) {
      users.push(user);
      return res.status(200).json({ user, message: `${user.firstName} added` });
    } else {
      return res.status(400).json({ message: "please provide valid data" });
    }
  } catch (error) {
    return res.status(400).json(error.message);
  }
});

// update the user (put)
app.put("/users/:id", (req, res) => {
  try {
    const id = req.params.id;
    const newUser = req.body;
    let flag = false;
    console.log(id, "....", newUser);

    if (newUser) {
      users = users.map((user) => {
        if (user.id == id) {
          flag = true;
          return newUser;
        } else {
          return user;
        }
      });
    }
    if (flag) {
      return res.status(200).json({ newUser: newUser, updatedList: users });
    } else {
      return res.status(400).json({ message: "please enter valid data" });
    }
  } catch (error) {
    return res.status(400).json(error.message);
  }
});

// partially update (patch)
app.patch("/users/:id", (req, res) => {
  try {
    const id = req.params.id;
    const newUser = req.body;
    let flag = false;

    if (id && newUser) {
      users = users.map((user) => {
        if (user.id == id) {
          user = { ...user, ...newUser };
          console.log(user);
          flag = true;
          // return user;
        }
        return user;
      });
    }

    if (flag) {
      return res
        .status(200)
        .json({ message: "user Updated...", updatedList: users });
    } else {
      return res.status(400).json({ message: "please enter valid data" });
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// Delete User
app.delete("/users/:id", (req, res) => {
  try {
    const id = req.params.id;
    let deletedUser;
    if (id) {
      users = users.filter((user) => {
        if (user.id == id) {
          deletedUser = user;
        } else {
          return user;
        }
      });

      if (deletedUser) {
        return res
          .status(200)
          .json({ deletedUser: deletedUser, updatedList: users });
      } else {
        return res.status(400).json({ message: "user not found..." });
      }
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("Hello, From Express...");
});

app.listen(8000, () => {
  console.log(`server is running on http://localhost:8000`);
});
