const { PrismaClient } = require('@prisma/client');
const logger = require('../logger');
const { uploadToCloudinary } = require('../utils/cloudinary');

const prisma = new PrismaClient();

const createAnnouncement = async (req, res, next) => {
  try {
    const { title, description, price, category, contactInfo } = req.body;
    const userId = req.user.userId;

    const data = {
      title: title.trim(),
      description: description.trim(),
      price: parseFloat(price),
      category,
      contactInfo: contactInfo.trim(),
      userId,
    };

    if (req.file) {
      data.imageUrl = await uploadToCloudinary(req.file.path);
      logger.info({ userId, imageUrl: data.imageUrl }, 'Photo uploaded');
    }

    const announcement = await prisma.announcement.create({ data });

    logger.info({ announcementId: announcement.id, userId }, 'Announcement created');

    res.status(201).json(announcement);
  } catch (error) {
    next(error);
  }
};

module.exports = createAnnouncement;
