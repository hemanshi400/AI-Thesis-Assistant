const Draft = require('../models/Draft');

exports.createDraft = async (req, res) => {
  try {
    const { title, abstract, keywords, conclusion, formatType, sections, disclaimer, warnings } = req.body;
    if (!title || !abstract || !sections) {
      return res.status(400).json({ error: 'Title, abstract, and sections are required to save a draft' });
    }

    const latestDraft = await Draft.findOne({ user: req.user._id, title }).sort({ version: -1 });
    const version = latestDraft ? latestDraft.version + 1 : 1;

    const draft = await Draft.create({
      user: req.user._id,
      title,
      abstract,
      keywords,
      conclusion,
      formatType,
      sections,
      disclaimer,
      warnings,
      version
    });

    res.status(201).json(draft);
  } catch (error) {
    console.error('Failed to save draft', error.message);
    res.status(500).json({ error: 'Failed to save draft', message: error.message });
  }
};

exports.getDrafts = async (req, res) => {
  try {
    const drafts = await Draft.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(drafts);
  } catch (error) {
    console.error('Failed to fetch drafts', error.message);
    res.status(500).json({ error: 'Failed to fetch drafts', message: error.message });
  }
};

exports.getDraftById = async (req, res) => {
  try {
    const draft = await Draft.findOne({ _id: req.params.id, user: req.user._id });
    if (!draft) {
      return res.status(404).json({ error: 'Draft not found' });
    }
    res.json(draft);
  } catch (error) {
    console.error('Failed to fetch draft', error.message);
    res.status(500).json({ error: 'Failed to fetch draft', message: error.message });
  }
};
