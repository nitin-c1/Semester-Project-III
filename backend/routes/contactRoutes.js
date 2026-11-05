import { Router } from 'express';
import { Contact } from '../models/Contact.js';

const router = Router();

// Get all contacts from MongoDB
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json({ success: true, count: contacts.length, contacts });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Create a single contact in MongoDB
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, area, tag, source } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }

    const newContact = new Contact({
      name: name.trim(),
      phone: phone?.trim() || '',
      email: email?.trim() || 'tsgnitin3@gmail.com',
      area: area?.trim() || '',
      tag: tag?.trim() || 'Customer',
      source: source || 'Manual'
    });

    const saved = await newContact.save();
    return res.status(201).json({ success: true, contact: saved });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

// Batch import contacts into MongoDB
router.post('/batch', async (req, res) => {
  try {
    const { contacts } = req.body;
    if (!Array.isArray(contacts) || contacts.length === 0) {
      return res.status(400).json({ success: false, error: 'Contacts array required' });
    }

    const docs = contacts.map((c) => ({
      name: c.name?.trim() || 'Customer',
      phone: c.phone?.trim() || '',
      email: c.email?.trim() || 'tsgnitin3@gmail.com',
      area: c.area?.trim() || c.location || '',
      tag: c.tag?.trim() || 'Imported',
      source: 'CSV Import'
    }));

    const inserted = await Contact.insertMany(docs);
    return res.status(201).json({ success: true, count: inserted.length, contacts: inserted });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

// Update a contact
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Contact.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }
    return res.json({ success: true, contact: updated });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

// Delete a contact
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }
    return res.json({ success: true, message: 'Contact deleted' });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

// Clear all contacts
router.delete('/', async (req, res) => {
  try {
    await Contact.deleteMany({});
    return res.json({ success: true, message: 'All contacts cleared' });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
