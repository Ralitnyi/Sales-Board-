const { PrismaClient } = require('@prisma/client');
const createError = require('http-errors');
const logger = require('../logger');
const { uploadToCloudinary } = require('../utils/cloudinary');

const prisma = new PrismaClient();

const updateAnnouncement = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, description, price, category, contactInfo } = req.body;
    const userId = req.user.userId;

    const announcement = await prisma.announcement.findUnique({
      where: { id },
    });

    if (!announcement) {
      throw createError(404, 'Announcement not found');
    }

    if (announcement.userId !== userId) {
      throw createError(403, 'Access denied');
    }

    const data = {};
    if (title !== undefined) data.title = title.trim();
    if (description !== undefined) data.description = description.trim();
    if (price !== undefined) data.price = parseFloat(price);
    if (category !== undefined) data.category = category;
    if (contactInfo !== undefined) data.contactInfo = contactInfo.trim();

    if (req.file) {
      data.imageUrl = await uploadToCloudinary(req.file.path);
      logger.info({ userId, announcementId: id, imageUrl: data.imageUrl }, 'Photo uploaded');
    }

    const updatedAnnouncement = await prisma.announcement.update({
      where: { id },
      data,
    });

    res.json(updatedAnnouncement);
  } catch (error) {
    next(error);
  }
};

module.exports = updateAnnouncement;
