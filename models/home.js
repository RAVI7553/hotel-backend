// Core Modules\\\
// const ObjectId = mongodb.ObjectId;
const mongoose = require("mongoose");

// Mongoose Schema Definition
const homeSchema = new mongoose.Schema({
  houseName: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  rating: { type: String, required: true },
  photoUrl: String,
  description: String,
});

homeSchema.pre("findOneAndDelete", async function () {
  console.log("Home Pre Remove Middleware Triggered");
  const homeId = this.getQuery()._id;
  // Remove associated favourites
  await mongoose.model("Favourite").deleteMany({ homeId: homeId });
});

module.exports = mongoose.model("Home", homeSchema);

// module.exports = class Home {
//   constructor(_id, houseName, price, location, rating, photoUrl, description) {
//     this._id = _id;
//     this.houseName = houseName;
//     this.price = price;
//     this.location = location;
//     this.rating = rating;
//     this.photoUrl = photoUrl;
//     this.description = description;
//   }

//   save() {
//     const db = getDB();
//     if (this._id) {
//       //Update the existing home
//       const id = new ObjectId(this._id);
//       delete this._id;
//       return db.collection("homes").updateOne({ _id: id }, { $set: this });
//     } else {
//       // Insert a new home
//       return db.collection("homes").insertOne(this);
//     }
//   }

//   static fetchAll() {
//     const db = getDB();
//     return db.collection("homes").find().toArray();
//   }

//   static findById(id) {
//     const db = getDB();
//     return db
//       .collection("homes")
//       .find({ _id: new mongodb.ObjectId(id) })
//       .next();
//   }

//   static deleteById(id) {
//     const db = getDB();
//     return db.collection("homes").deleteOne({ _id: new mongodb.ObjectId(id) });
//   }
// };
