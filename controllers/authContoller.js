exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    pageTitle: "Login Page",
    currentPage: "Login",
    isLoggedIn: false,
  });
};

// exports.postLogin = (req, res, next) => {
//   req.isLoggedIn = true;
//   console.log(req.isLoggedIn);
//   res.redirect("/");
// };

exports.postLogin = (req, res, next) => {
  //console.log("this is the request body ", req.body);
  req.session.isLoggedIn = true;
  //res.cookie("isLoggedIn", true);
  //req.isLoggedIn = true;
  res.redirect("/");
};

exports.postLogout = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
