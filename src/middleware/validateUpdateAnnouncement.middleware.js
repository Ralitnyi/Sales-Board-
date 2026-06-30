const updateAnnouncementValidator = require('../validators/updateAnnouncementValidator');

const validateUpdateAnnouncement = (req, res, next) => {
  if (req.file) {
    return next();
  }
  return updateAnnouncementValidator(req, res, next);
};

module.exports = validateUpdateAnnouncement;
