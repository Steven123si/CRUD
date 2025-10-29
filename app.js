import express from "express";
const app = express();
const PORT = 3000;
import users from "./route/users.js";
import pets from "./route/pets.js";
import workers from "./route/workers.js";

app.use("/users", users);
app.use("/pets", pets);
app.use("/workers", workers)




app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    console.log(`http://127.0.0.1:${PORT}`);
    console.log (`http://[::]:${PORT}`);
})