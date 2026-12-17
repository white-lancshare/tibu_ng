require("dotenv").config();
const express = require("express");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("./database/database");

const PORT = process.env.PORT;
const app = express();

const userRouter = require("./routes/userRouter");
const walletRouter = require("./routes/walletRouter");
const transactionRouter = require("./routes/transactionRoutes");
const listingRouter = require("./routes/listing");
const categoryRouter = require("./routes/category");
const savedListingRouter = require("./routes/savedListing");


const activatePendingListings = require("./utils/helpers");

const morgan = require("morgan");
const cors = require("cors");

app.use(express.json());
app.use(morgan("dev"));
app.use(cors({
    origin: "*"
}));

app.use(userRouter);
app.use(walletRouter);
app.use(transactionRouter);
app.use("/api/listings", listingRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/saved", savedListingRouter);



app.listen(PORT, () => {
  console.log(`server is running on port:${PORT}`);
  setInterval(activatePendingListings, 60 * 1000);
});
