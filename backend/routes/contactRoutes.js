const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// ADD CONTACT
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET ALL CONTACTS
router.get('/', async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// DELETE CONTACT
router.delete('/:id', async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: 'Contact deleted successfully' });
});

module.exports = router;