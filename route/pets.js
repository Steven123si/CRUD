import express from "express";

const route = express.Router();

route.get("/", (req, res) => {
    res.send({
        message: "lista de todas las mascotas",
        status: 200,
        type: "get pets"
    });
});

route.delete("/", (req, res) => {
    res.send({
        message: "eliminando una mascota",
        status: 200,
        type: "delete pet"
    });
});

route.put("/", (req, res) => {
    res.send({
        message: "update de mascotas",
        status: 200,
        type: "update pets"
    });
});

route.patch("/", (req, res) => {
    res.send({
        message: "update de una sola mascota",
        status: 200,
        type: "update de una mascota"
    });
});

export default route;
