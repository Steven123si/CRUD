import express from "express";

const route = express.Router();

route.get("/", (req, res) => {
    res.send({
        message: "lista de todas los trabajadores",
        status: 200,
        type: "get workers"
    });
});

route.delete("/", (req, res) => {
    res.send({
        message: "eliminando una trabajador",
        status: 200,
        type: "delete worker"
    });
});

route.put("/", (req, res) => {
    res.send({
        message: "update de trabajadores",
        status: 200,
        type: "update workers"
    });
});

route.patch("/", (req, res) => {
    res.send({
        message: "update de un solo trabajador",
        status: 200,
        type: "update de un worker"
    });
});

export default route;
