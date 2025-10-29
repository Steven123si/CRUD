import express from "express";

const route = express.Router();

route.get("/", (req, res) => {
    res.send({
        message: "lista de todas los usuarios",
        status: 200,
        type: "get users"
    });
});

route.delete("/", (req, res) => {
    res.send({
        message: "eliminando un usuario",
        status: 200,
        type: "delete user"
    });
});

route.put("/", (req, res) => {
    res.send({
        message: "update de usuarios",
        status: 200,
        type: "update users"
    });
});

route.patch("/", (req, res) => {
    res.send({
        message: "update de un solo usuario",
        status: 200,
        type: "update de un solo user"
    });
});

export default route;
