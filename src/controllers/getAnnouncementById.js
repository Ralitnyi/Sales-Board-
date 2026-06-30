const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getAnnouncementById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const announcement = await prisma.announcement.findUnique({
      where: { id },
    });

    if (!announcement) {
      return res.status(404).json({ error: 'Announcement not found' });
    }

    res.json(announcement);
  } catch (error) {
    next(error);
  }
};

module.exports = getAnnouncementById;
