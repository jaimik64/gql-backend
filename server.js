const express = require("express");
require('dotenv').config();
const { graphqlHTTP } = require("express-graphql");
const schema = require("./schema/schema");
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const serverPort = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI);
mongoose.connection.once('open', () => {
    console.log("connected to database");
})

app.use(cors());
app.use("/graphql", graphqlHTTP({
    schema,
    graphiql: true
}));

app.listen(serverPort, () => {
    console.log("Server started on port: ", serverPort);
})