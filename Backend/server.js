const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const port = process.env.PORT || 5000;
const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
const databasePath = path.join(__dirname, "database.json");

const starterProducts = [
  {
    slug: "ocean-view-villa",
    name: "Ocean View Villa",
    location: "Diani Beach",
    price: "KSh 1,500",
    image: "/House1.jpg",
    beds: "4 Beds",
    baths: "3 Baths",
    feature: "Sea View",
    description:
      "A bright coastal villa with sea views, spacious rooms, and a calm vacation feel."
  },
  {
    slug: "palm-garden-home",
    name: "Palm Garden Home",
    location: "Nyali",
    price: "KSh 1,200",
    image: "/house2.jpg",
    beds: "3 Beds",
    baths: "2 Baths",
    feature: "Garden",
    description:
      "A comfortable garden home with warm spaces for families and small groups."
  },
  {
    slug: "coral-ridge-house",
    name: "Coral Ridge House",
    location: "Bamburi",
    price: "KSh 950",
    image: "/House3.jpg",
    beds: "3 Beds",
    baths: "2 Baths",
    feature: "Parking",
    description:
      "A clean, easygoing home with parking and practical spaces for short stays."
  },
  {
    slug: "lagoon-estate",
    name: "Lagoon Estate",
    location: "Kilifi",
    price: "KSh 1,800",
    image: "/House4.jpg",
    beds: "5 Beds",
    baths: "4 Baths",
    feature: "Pool",
    description:
      "A larger estate with polished rooms, a pool, and room for group stays."
  },
  {
    slug: "sandy-cove-residence",
    name: "Sandy Cove Residence",
    location: "Watamu",
    price: "KSh 2,100",
    image: "/House 5.jpg",
    beds: "6 Beds",
    baths: "5 Baths",
    feature: "Family Stay",
    description:
      "A family-sized residence with generous rooms and a relaxed coastal mood."
  }
];

const defaultDatabase = {
  products: starterProducts,
  bookings: []
};

app.use(express.json({ limit: "12mb" }));

app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type,x-admin-password");

  if (request.method === "OPTIONS") {
    response.sendStatus(204);
    return;
  }

  next();
});

function readDatabase() {
  if (!fs.existsSync(databasePath)) {
    writeDatabase(defaultDatabase);
  }

  const raw = fs.readFileSync(databasePath, "utf8");
  return JSON.parse(raw);
}

function writeDatabase(data) {
  fs.writeFileSync(databasePath, JSON.stringify(data, null, 2));
}

function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function requireAdmin(request, response, next) {
  if (request.headers["x-admin-password"] !== adminPassword) {
    response.status(401).json({ message: "Admin password is required." });
    return;
  }

  next();
}

app.get("/api/health", (request, response) => {
  response.json({ message: "Backend is running", port });
});

app.get("/", (request, response) => {
  response.json({
    message: "Shoreline backend is running.",
    frontend: "http://localhost:5173",
    health: "/api/health",
    products: "/api/products"
  });
});

app.post("/api/admin/login", (request, response) => {
  if (request.body.password !== adminPassword) {
    response.status(401).json({ message: "Incorrect admin password." });
    return;
  }

  response.json({ message: "Admin login successful." });
});

app.get("/api/products", (request, response) => {
  const database = readDatabase();
  response.json(database.products);
});

app.post("/api/products", requireAdmin, (request, response) => {
  const database = readDatabase();
  const name = request.body.name?.trim();

  if (!name) {
    response.status(400).json({ message: "Product name is required." });
    return;
  }

  const slug = request.body.slug ? makeSlug(request.body.slug) : makeSlug(name);
  const product = {
    slug,
    name,
    location: request.body.location?.trim() || "Kenya Coast",
    price: request.body.price?.trim() || "KSh 0",
    image: request.body.image || starterProducts[0].image,
    beds: request.body.beds?.trim() || "1 Bed",
    baths: request.body.baths?.trim() || "1 Bath",
    feature: request.body.feature?.trim() || "Available",
    description: request.body.description?.trim() || "A newly added coastal property."
  };

  database.products = [...database.products.filter((item) => item.slug !== slug), product];
  writeDatabase(database);
  response.status(201).json(product);
});

app.delete("/api/products/:slug", requireAdmin, (request, response) => {
  const database = readDatabase();
  const beforeCount = database.products.length;
  database.products = database.products.filter((product) => product.slug !== request.params.slug);

  if (database.products.length === beforeCount) {
    response.status(404).json({ message: "Product not found." });
    return;
  }

  writeDatabase(database);
  response.json({ message: "Product removed." });
});

app.get("/api/bookings", requireAdmin, (request, response) => {
  const database = readDatabase();
  response.json(database.bookings);
});

app.post("/api/bookings", (request, response) => {
  const database = readDatabase();
  const houseSlug = request.body.houseSlug;
  const houseName = request.body.houseName;

  if (!houseSlug || !houseName || !request.body.guestName?.trim()) {
    response.status(400).json({ message: "House and guest name are required." });
    return;
  }

  const existingBooking = database.bookings.find((booking) => booking.houseSlug === houseSlug);
  if (existingBooking) {
    response.status(409).json({
      message: "This house is already booked.",
      booking: existingBooking
    });
    return;
  }

  const booking = {
    id: crypto.randomUUID(),
    houseSlug,
    houseName,
    guestName: request.body.guestName.trim(),
    guestEmail: request.body.guestEmail?.trim() || "",
    dates: request.body.dates?.trim() || "",
    amount: Number(request.body.amount || 0),
    paymentStatus: "Pending",
    createdAt: new Date().toISOString()
  };

  database.bookings = [booking, ...database.bookings];
  writeDatabase(database);
  response.status(201).json(booking);
});

app.patch("/api/bookings/:id/payment", requireAdmin, (request, response) => {
  const database = readDatabase();
  const allowedStatuses = ["Pending", "Received"];

  if (!allowedStatuses.includes(request.body.paymentStatus)) {
    response.status(400).json({ message: "Payment status must be Pending or Received." });
    return;
  }

  const booking = database.bookings.find((item) => item.id === request.params.id);
  if (!booking) {
    response.status(404).json({ message: "Booking not found." });
    return;
  }

  booking.paymentStatus = request.body.paymentStatus;
  writeDatabase(database);
  response.json(booking);
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
