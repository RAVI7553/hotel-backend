// Core Modules\\
const mongoose = require("mongoose");

const favouriteSchema = new mongoose.Schema({
  homeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Home",
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model("Favourite", favouriteSchema);

// module.exports = class Favourite {
//   constructor(homeId) {
//     this.homeId = homeId;
//   }
//   save(homeId) {
//     const db = getDB();

//     return db
//       .collection("favourites")
//       .findOne({ homeId: this.homeId })
//       .then((existingFav) => {
//         if (existingFav) {
//           console.log("Favourite already exists");
//           return { message: "Home already exists" };
//         }
//         return db.collection("favourites").insertOne(this);
//       });
//   }

//   static getFavourites() {
//     const db = getDB();
//     return db.collection("favourites").find().toArray();
//   }

//   static deleteById(delHomeId) {
//     const db = getDB();
//     return db.collection("favourites").deleteOne({ homeId: delHomeId });
//   }
// };
