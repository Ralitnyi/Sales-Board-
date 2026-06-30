const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getAnnouncements = async (req, res, next) => {
  try {
    const { search, sort, page } = req.query;
    const perPage = 10;
    const skip = (page - 1) * perPage;

    const where = search
      ? {
          title: { contains: search, mode: 'insensitive' },
        }
      : {};

    const orderBy = sort === 'oldest' ? { createdAt: 'asc' } : { createdAt: 'desc' };

    const [total, announcements] = await Promise.all([
      prisma.announcement.count({ where }),
      prisma.announcement.findMany({
        where,
        orderBy,
        skip,
        take: perPage,
      }),
    ]);

    const totalPages = Math.ceil(total / perPage);

    res.json({
      data: announcements,
      pagination: {
        total,
        page: parseInt(page),
        totalPages,
        perPage,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = getAnnouncements;
