const citationService = require('../services/citationService');

exports.searchCitationSuggestions = async (req, res) => {
  try {
    const query = req.query.query || req.query.q || '';
    const citations = await citationService.searchCitations(query, 6);
    res.json({ citations });
  } catch (error) {
    console.error('Citation lookup failed', error.message);
    res.status(500).json({ error: 'Failed to search citations', message: error.message });
  }
};
