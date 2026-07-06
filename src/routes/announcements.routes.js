const express = require('express');
const router = express.Router();
const getAnnouncements = require('../controllers/getAnnouncements');
const getAnnouncementById = require('../controllers/getAnnouncementById');
const createAnnouncement = require('../controllers/createAnnouncement');
const updateAnnouncement = require('../controllers/updateAnnouncement');
const deleteAnnouncement = require('../controllers/deleteAnnouncement');
const getAnnouncementsValidator = require('../validators/getAnnouncementsValidator');
const announcementIdValidator = require('../validators/announcementIdValidator');
const createAnnouncementValidator = require('../validators/createAnnouncementValidator');
const validateUpdateAnnouncement = require('../middleware/validateUpdateAnnouncement.middleware');
const upload = require('../middleware/upload.middleware');
const parseFormData = require('../middleware/parseFormData.middleware');
const { authenticate } = require('../middleware/auth.middleware');

/**
 * @swagger
 * /announcements:
 *   get:
 *     summary: Get all announcements
 *     tags: [Announcements]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in title field (case-insensitive)
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [newest, oldest]
 *           default: newest
 *         description: Sort order by creation date
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: List of announcements with pagination
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Announcement'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     perPage:
 *                       type: integer
 */
router.get('/announcements', getAnnouncementsValidator, getAnnouncements);

/**
 * @swagger
 * /announcements/{id}:
 *   get:
 *     summary: Get a single announcement by ID
 *     tags: [Announcements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Announcement ID
 *     responses:
 *       200:
 *         description: Announcement details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       404:
 *         description: Announcement not found
 */
router.get('/announcements/:id', announcementIdValidator, getAnnouncementById);

/**
 * @swagger
 * /announcements:
 *   post:
 *     summary: Create a new announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - price
 *               - category
 *               - contactInfo
 *             properties:
 *               title:
 *                 type: string
 *                 description: Announcement title (trimmed)
 *               description:
 *                 type: string
 *                 description: Detailed description (trimmed)
 *               price:
 *                 type: number
 *                 format: float
 *                 minimum: 0
 *                 exclusiveMinimum: true
 *                 description: Price must be positive
 *               category:
 *                 type: string
 *                 enum: [electronics, furniture, clothing, books, other]
 *                 description: Category of the announcement
 *               contactInfo:
 *                 type: string
 *                 description: Contact information (trimmed)
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Optional announcement photo
 *     responses:
 *       201:
 *         description: Announcement created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       401:
 *         description: Authentication required
 *       400:
 *         description: Validation error
 */
router.post(
  '/announcements',
  authenticate,
  upload.single('image'),
  parseFormData,
  createAnnouncementValidator,
  createAnnouncement
);

/**
 * @swagger
 * /announcements/{id}:
 *   patch:
 *     summary: Partially update an announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Announcement ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               title:
 *                 type: string
 *                 description: Announcement title (trimmed)
 *               description:
 *                 type: string
 *                 description: Detailed description (trimmed)
 *               price:
 *                 type: number
 *                 format: float
 *                 minimum: 0
 *                 exclusiveMinimum: true
 *                 description: Price must be positive
 *               category:
 *                 type: string
 *                 enum: [electronics, furniture, clothing, books, other]
 *               contactInfo:
 *                 type: string
 *                 description: Contact information (trimmed)
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Optional announcement photo
 *     responses:
 *       200:
 *         description: Announcement updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Announcement'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Permission denied (not the owner)
 *       400:
 *         description: Validation error or no fields provided
 */
router.patch(
  '/announcements/:id',
  authenticate,
  upload.single('image'),
  parseFormData,
  validateUpdateAnnouncement,
  updateAnnouncement
);

/**
 * @swagger
 * /announcements/{id}:
 *   delete:
 *     summary: Delete an announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Announcement ID
 *     responses:
 *       204:
 *         description: Announcement deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Permission denied (not the owner)
 *       404:
 *         description: Announcement not found
 */
router.delete('/announcements/:id', authenticate, announcementIdValidator, deleteAnnouncement);

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   schemas:
 *     Announcement:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique announcement ID
 *         title:
 *           type: string
 *           description: Announcement title
 *         description:
 *           type: string
 *           description: Detailed description
 *         price:
 *           type: number
 *           format: float
 *           description: Price
 *         category:
 *           type: string
 *           enum: [electronics, furniture, clothing, books, other]
 *           description: Category
 *         contactInfo:
 *           type: string
 *           description: Contact information
 *         imageUrl:
 *           type: string
 *           format: uri
 *           description: URL of the announcement photo on Cloudinary
 *         userId:
 *           type: integer
 *           description: ID of the user who owns this announcement
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 */

module.exports = router;
