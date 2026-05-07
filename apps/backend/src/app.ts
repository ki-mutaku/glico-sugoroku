import { Hono } from "hono";

export const app = new Hono();

app.get("/", (c) => c.text("Glico Game Backend is running!"));
