const prisma = require('../../prisma/client');

const deleteAnnouncement = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    await prisma.announcement.delete({
      where: { id },
    });

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = deleteAnnouncement;
