const express = require('express');
const { PrismaClient } = require('@prisma/client');
const path = require('path');
const methodOverride = require('method-override');

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const sort = req.query.sort || 'newest';

    const searchLower = search.toLowerCase();
    const where = search
      ? {
          OR: [
            { title: { contains: search } },
            { description: { contains: search } },
          ],
        }
      : {};

    const orderBy = sort === 'oldest' ? { createdAt: 'asc' } : { createdAt: 'desc' };

    const total = await prisma.announcement.count({ where });

    const announcements = await prisma.announcement.findMany({
      where,
      orderBy,
      skip: offset,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    res.render('index', {
      announcements,
      currentPage: page,
      totalPages,
      search,
      sort,
    });
  } catch (error) {
    next(error);
  }
});

app.get('/announcements', (req, res) => {
  res.render('new', { errors: {}, formData: {} });
});

app.post('/announcements', async (req, res, next) => {
  try {
    const { title, description, price, category, contactInfo } = req.body;

    const errors = {};
    if (!title || title.trim() === '') {
      errors.title = 'Title is required';
    }
    if (!description || description.trim() === '') {
      errors.description = 'Description is required';
    }
    if (!price || isNaN(parseFloat(price))) {
      errors.price = 'Valid price is required';
    }
    if (!category) {
      errors.category = 'Category is required';
    }
    if (!contactInfo || contactInfo.trim() === '') {
      errors.contactInfo = 'Contact info is required';
    }

    if (Object.keys(errors).length > 0) {
      return res.render('new', { errors, formData: req.body });
    }

    const announcement = await prisma.announcement.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price),
        category,
        contactInfo: contactInfo.trim(),
      },
    });

    res.redirect(`/announcements/${announcement.id}`);
  } catch (error) {
    next(error);
  }
});

app.get('/announcements/:id', async (req, res, next) => {
  try {
    const announcement = await prisma.announcement.findUnique({
      where: { id: parseInt(req.params.id) },
    });

    if (!announcement) {
      return res.status(404).render('404', { message: 'Announcement not found' });
    }

    res.render('announcement', { announcement });
  } catch (error) {
    next(error);
  }
});

app.delete('/announcements/:id', async (req, res, next) => {
  try {
    await prisma.announcement.delete({
      where: { id: parseInt(req.params.id) },
    });

    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
