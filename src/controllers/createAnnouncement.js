const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const createAnnouncement = async (req, res, next) => {
  try {
    const { title, description, price, category, contactInfo } = req.body;
    const userId = req.user.userId;

    const announcement = await prisma.announcement.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price),
        category,
        contactInfo: contactInfo.trim(),
        userId,
      },
    });

    res.status(201).json(announcement);
  } catch (error) {
    next(error);
  }
};

module.exports = createAnnouncement;
