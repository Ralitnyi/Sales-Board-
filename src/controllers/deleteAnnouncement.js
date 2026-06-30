const { PrismaClient } = require('@prisma/client');
const createError = require('http-errors');

const prisma = new PrismaClient();

const deleteAnnouncement = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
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

    await prisma.announcement.delete({
      where: { id },
    });

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = deleteAnnouncement;
