const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
const MONGO_URL =
  "mongodb+srv://Ravichandra:Babythanos@babythanos.5tbqccf.mongodb.net/?appName=Babythanos";

let _db;

const mongoConnect = (callback) => {
  MongoClient.connect(MONGO_URL)
    .then((client) => {
      console.log("Connected to MongoDB");
      _db = client.db("airbnb");
      callback();
    })
    .catch((err) => {
      console.log("Failed to connect to MongoDB", err);
    });
};

const getDB = () => {
  if (!_db) {
    throw new Error("No database found!");
  }
  return _db;
};

exports.mongoConnect = mongoConnect;
exports.getDB = getDB;
