const updateAnnouncementValidator = require('../validators/updateAnnouncementValidator');

const validateUpdateAnnouncement = (req, res, next) => {
  return updateAnnouncementValidator(req, res, next);
};

module.exports = validateUpdateAnnouncement;