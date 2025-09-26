import express from "express";
const app = express();
import { getAllLeads ,createLead} from "./lead.js";

app.get("/getAllLeads", getAllLeads);
app.post("/createLead", createLead);
export default app;
