import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const app = express();

const options = {
  definition: { openapi: "3.0.0", info: { title: "API", version: "1.0.0" } },
  apis: ["./swagger.js"]
};
const specs = swaggerJsdoc(options);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(specs));

app.get("/hello", (req, res) => res.send("Hello"));
app.listen(3000);
