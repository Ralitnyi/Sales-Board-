const prisma = require('../../prisma/client');

const getAnnouncements = async (req, res, next) => {
  try {
    const { search, sort, page } = req.query;
    const perPage = 10;
    const currentPage = parseInt(page) || 1;
    const skip = (currentPage - 1) * perPage;

    const where = search
      ? {
          title: { contains: search },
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
        page: currentPage,
        totalPages,
        perPage,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = getAnnouncements;
