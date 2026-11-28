require("dotenv").config();
const mongoose = require("mongoose");
const Ticket = require("./models/Ticket");

const tickets = [
  {
    title: "Login page not loading on mobile",
    description:
      "Login page stays blank on Android Chrome after I type my password and tap Sign in.",
    priority: "High",
    category: "Login",
    status: "Open",
  },
  {
    title: "Payment failed but money deducted",
    description:
      "UPI payment failed on the checkout page, but Rs 499 was deducted from my bank account.",
    priority: "High",
    category: "Payment",
    status: "Open",
  },
  {
    title: "Forgot password email never arrives",
    description:
      "I asked for a password reset three times, no email came, not even in spam.",
    priority: "Medium",
    category: "Account",
    status: "In Progress",
  },
  {
    title: "Order shows delivered but I did not get it",
    description:
      "Tracking says delivered at 2 pm, no parcel came and no call from the delivery person.",
    priority: "High",
    category: "Delivery",
    status: "Open",
  },
  {
    title: "Website is slow on the pricing page",
    description: "Pricing page takes more than 10 seconds to load on my laptop.",
    priority: "Low",
    category: "Website",
    status: "Open",
  },
  {
    title: "App crashes when I upload a photo",
    description:
      "The app closes as soon as I pick a photo from the gallery to upload.",
    priority: "Medium",
    category: "Mobile App",
    status: "In Progress",
  },
  {
    title: "Wrong amount charged on my bill",
    description:
      "My bill shows Rs 1,299, my plan is Rs 999, I did not buy any add-on.",
    priority: "High",
    category: "Billing",
    status: "Open",
  },
  {
    title: "Cannot change my phone number",
    description:
      "The edit phone number button does nothing, I need to change my old number.",
    priority: "Medium",
    category: "Account",
    status: "Resolved",
  },
  {
    title: "Refund not received after 7 days",
    description:
      "I cancelled my order a week ago, the app says refund processed, my bank shows nothing.",
    priority: "Medium",
    category: "Payment",
    status: "In Progress",
  },
  {
    title: "Search does not find my old orders",
    description:
      "Search by order id shows no result, even for orders from last month.",
    priority: "Low",
    category: "Website",
    status: "Open",
  },
  {
    title: "Two factor code is always wrong",
    description:
      "The 6 digit code from my authenticator app is rejected every time, even when I type it fast.",
    priority: "High",
    category: "Login",
    status: "Open",
  },
  {
    title: "App shows the wrong language after update",
    description:
      "After the last update the app opened in a language I did not pick, I had to change it back by hand.",
    priority: "Low",
    category: "Mobile App",
    status: "Closed",
  },
];

async function seed() {
  let memoryServer = null;
  let uri = process.env.MONGODB_URI;

  if (!uri) {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
  }

  await mongoose.connect(uri);
  await Ticket.deleteMany({});
  const saved = await Ticket.insertMany(tickets);
  console.log("Seeded " + saved.length + " tickets");
  await mongoose.disconnect();

  if (memoryServer) {
    await memoryServer.stop();
  }
}

seed().catch((err) => {
  console.log("Seed failed: " + err.message);
  process.exit(1);
});
