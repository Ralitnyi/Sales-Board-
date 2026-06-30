const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const updateAnnouncement = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, description, price, category, contactInfo } = req.body;

    const data = {};
    if (title !== undefined) data.title = title.trim();
    if (description !== undefined) data.description = description.trim();
    if (price !== undefined) data.price = parseFloat(price);
    if (category !== undefined) data.category = category;
    if (contactInfo !== undefined) data.contactInfo = contactInfo.trim();

    const announcement = await prisma.announcement.update({
      where: { id },
      data,
    });

    res.json(announcement);
  } catch (error) {
    next(error);
  }
};

module.exports = updateAnnouncement;
