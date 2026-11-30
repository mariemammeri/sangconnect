import "dotenv/config";
import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import donneurRoutes from "./routes/donneur.routes.js";
import centreRoutes from "./routes/centre.routes.js";
import donorRoutes from "./routes/donor.routes.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
    res.json({ message: "Bienvenue dans l'API SangConnect" });
});

app.get("/api/health", (req, res) => {
    res.json({ status: "OK", service: "SangConnect" });
});

app.use("/api/donneurs", donneurRoutes);
app.use("/api/centres", centreRoutes);
app.use("/api/donors", donorRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route introuvable" });
});

export default app;