const parseFormData = (req, res, next) => {
  if (req.file) {
    if (req.body.price !== undefined) {
      req.body.price = parseFloat(req.body.price);
    }
  }
  next();
};

module.exports = parseFormData;