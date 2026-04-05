import { Hono } from "hono";
import { cors } from "hono/cors";
import { PrismaClient } from "@prisma/client";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { serve } from "@hono/node-server"; // Tambahkan ini

const app = new Hono();
// Tambahkan ini di bawah "const app = new Hono()"
app.get("/", (c) => {
  return c.text("Server Barber Shop Ready!");
});
const prisma = new PrismaClient();

app.use("/api/*", cors());

app.get("/api/v1/barbers", async (c) => {
  const barbers = await prisma.barber.findMany();
  return c.json(barbers);
});

app.post(
  "/api/v1/bookings",
  zValidator(
    "json",
    z.object({
      customerName: z.string(),
      barberId: z.number(),
      bookingDate: z.string(),
      service: z.string(),
    }),
  ),
  async (c) => {
    const body = c.req.valid("json");
    const booking = await prisma.booking.create({
      data: {
        ...body,
        bookingDate: new Date(body.bookingDate),
      },
    });
    return c.json({ message: "Booking Berhasil!", data: booking }, 201);
  },
);

// Tambahkan bagian ini agar server berjalan di port 3000
const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});

export default app;
