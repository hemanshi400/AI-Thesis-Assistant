const aiService = require('../services/aiService');
const promptService = require('../services/promptService');
const citationService = require('../services/citationService');
const plagiarismUtils = require('../utils/plagiarismUtils');

const buildResponse = (sections) => ({
  sections,
  disclaimer: 'This content is AI-assisted and should be reviewed. It is intended as a draft and not a final thesis.',
  warnings: plagiarismUtils.findWarnings(Object.values(sections).join('\n\n'))
});

exports.generateIntroduction = async (req, res) => {
  try {
    const { title, abstract, keywords } = req.body;
    if (!title || !abstract) {
      return res.status(400).json({ error: 'Title and abstract are required' });
    }

    const prompt = promptService.generateIntroduction(title, abstract, keywords);
    const content = await aiService.generateText(prompt);

    res.json({ section: 'Introduction', content, disclaimer: buildResponse({ introduction: content }).disclaimer });
  } catch (error) {
    console.error('Introduction generation failed', error.message);
    res.status(500).json({ error: 'Failed to generate introduction', message: error.message });
  }
};

exports.generateLiterature = async (req, res) => {
  try {
    const { title, keywords } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    let citationSources = [];
    try {
      citationSources = await citationService.searchCitations(`${title} ${keywords || ''}`);
    } catch (citationError) {
      console.warn('Citation search failed', citationError.message);
    }

    const prompt = promptService.generateLiterature(title, keywords, citationSources);
    const content = await aiService.generateText(prompt);

    res.json({ section: 'Literature Review', content, citationSources, disclaimer: buildResponse({ literatureReview: content }).disclaimer });
  } catch (error) {
    console.error('Literature generation failed', error.message);
    res.status(500).json({ error: 'Failed to generate literature review', message: error.message });
  }
};

exports.generateFull = async (req, res) => {
  try {
    const { title, abstract, keywords, conclusion: userConclusion, formatType } = req.body;
    if (!title || !abstract) {
      return res.status(400).json({ error: 'Title and abstract are required' });
    }

    const sections = {};

    const introPrompt = promptService.generateIntroduction(title, abstract, keywords);
    sections.introduction = await aiService.generateText(introPrompt);

    let citationSources = [];
    try {
      citationSources = await citationService.searchCitations(`${title} ${keywords || ''}`);
    } catch (citationError) {
      console.warn('Citation search failed', citationError.message);
    }

    const literaturePrompt = promptService.generateLiterature(title, keywords, citationSources);
    sections.literatureReview = await aiService.generateText(literaturePrompt);

    sections.problemStatement = await aiService.generateText(promptService.generateProblemStatement(title));
    sections.methodology = await aiService.generateText(promptService.generateMethodology(title));
    sections.results = await aiService.generateText(promptService.generateResultsPlaceholder(title));
    sections.discussion = await aiService.generateText(promptService.generateDiscussion(title, keywords));
    sections.conclusion = await aiService.generateText(promptService.generateConclusion(userConclusion));

    const responsePayload = buildResponse(sections);
    responsePayload.formatType = formatType || 'IEEE';
    responsePayload.citationSources = citationSources;
    res.json(responsePayload);
  } catch (error) {
    console.error('Full generation failed', error.message);
    res.status(500).json({ error: 'Failed to generate full draft', message: error.message });
  }
};

exports.generateSection = async (req, res) => {
  try {
    const { title, abstract, keywords, conclusion: userConclusion, sectionKey } = req.body;
    if (!title || !sectionKey) {
      return res.status(400).json({ error: 'Title and sectionKey are required' });
    }

    let citations = [];
    if (sectionKey === 'literatureReview') {
      try {
        citations = await citationService.searchCitations(`${title} ${keywords || ''}`);
      } catch (citationError) {
        console.warn('Citation search failed', citationError.message);
      }
    }

    const sectionPrompt = promptService.generateSection(sectionKey, title, abstract, keywords, userConclusion, citations);
    if (!sectionPrompt) {
      return res.status(400).json({ error: 'Unknown section key' });
    }

    const content = await aiService.generateText(sectionPrompt);
    res.json({ section: sectionKey, content, citationSources: citations, disclaimer: 'This content is AI-assisted and should be reviewed.' });
  } catch (error) {
    console.error('Section generation failed', error.message);
    res.status(500).json({ error: 'Failed to generate section', message: error.message });
  }
};

exports.searchCitations = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const citations = await citationService.searchCitations(query);
    res.json({ citations });
  } catch (error) {
    console.error('Citation search failed', error.message);
    res.status(500).json({ error: 'Failed to search citations', message: error.message });
  }
};
