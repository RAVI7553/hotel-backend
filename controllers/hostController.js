const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/editHome", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
    isLoggedIn: req.isLoggedIn,
  });
};

exports.getEditHome = (req, res, next) => {
  const id = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.findById(id).then((home) => {
    if (!home) {
      console.log("Home not found");
      return res.redirect("/");
    }

    res.render("host/editHome", {
      home: home,
      pageTitle: "Edit Home",
      currentPage: "host-homes",
      editing: editing,
      isLoggedIn: req.isLoggedIn,
    });
  });
};
exports.postEditHome = (req, res, next) => {
  const { _id, houseName, price, location, rating, photoUrl, description } =
    req.body;
  Home.findById(_id).then((home) => {
    home.houseName = houseName;
    home.price = price;
    home.location = location;
    home.rating = rating;
    home.photoUrl = photoUrl;
    home.description = description;
    home
      .save()
      .then(() => {
        res.redirect("/host/host-home-list");
      })
      .catch((err) => {
        console.log("Error updating home:", err);
      });
  });
};
exports.getHostHomes = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render("host/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
      isLoggedIn: req.isLoggedIn,
    });
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl, description } =
    req.body;
  const home = new Home({
    houseName,
    price,
    location,
    rating,
    photoUrl,
    description,
  });
  home
    .save()
    .then(() => {
      res.render("host/home-added", {
        pageTitle: "Home Added Successfully",
        currentPage: "homeAdded",
        isLoggedIn: req.isLoggedIn,
      });
    })
    .catch((err) => {
      console.log("Error adding home:", err);
    });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findByIdAndDelete(homeId)
    .then(() => {
      res.redirect("/host/host-home-list");
    })
    .catch((err) => {
      console.log("Error deleting home:", err);
    });
};
