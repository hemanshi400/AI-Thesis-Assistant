const safeKeywords = (keywords) => {
  if (!keywords) return 'None provided.';
  return keywords.split(',').map((item) => item.trim()).filter(Boolean).join(', ') || 'None provided.';
};

exports.generateIntroduction = (title, abstract, keywords) => {
  return `Act as a PhD-level academic writer. Write a formal Introduction for a thesis titled: "${title}". Use the abstract: "${abstract}". Include keywords: ${safeKeywords(keywords)}. Maintain a clear academic tone. Avoid creating fake citations and use placeholders such as [Author, Year] if you reference prior work. This is a draft to assist human authors; encourage review and revision.`;
};

exports.generateLiterature = (title, keywords, citationSources = []) => {
  const citationContext = citationSources.length
    ? `Use the following real citation suggestions as context without inventing details:\n${citationSources
        .map((item, index) => `${index + 1}. ${item.authors} (${item.year}) - ${item.title} - ${item.source}`)
        .join('\n')}`
    : 'Use available academic themes and theoretical context without inventing citations.';

  return `Act as a PhD-level academic writer. Write a Literature Review section for a thesis titled: "${title}". Use keywords: ${safeKeywords(keywords)}. ${citationContext} Organize the review into 3-4 cohesive paragraphs that compare key ideas, highlight recent developments, and clearly identify the research gap. Use academic structure with explicit transitions, avoid making up sources, and when a citation is referenced use placeholders such as [Author, Year]. Keep the tone formal, balanced, and evidence-oriented.`;
};

exports.generateProblemStatement = (title) => {
  return `Act as a PhD-level academic writer. Write a precise Problem Statement for a thesis titled: "${title}". Describe the research gap, significance, and the main question the study addresses. Keep the tone formal and grounded, without inventing specific citations.`;
};

exports.generateMethodology = (title) => {
  return `Act as a PhD-level academic writer. Write a Methodology section for a thesis titled: "${title}". Describe the research approach, data sources, and general methods suitable for academic work. Use an academic tone and avoid fabricating actual study data or citations.`;
};

exports.generateResultsPlaceholder = (title) => {
  return `Act as a PhD-level academic writer. Write a Results section placeholder for a thesis titled: "${title}". Use neutral, descriptive language to explain what types of findings would typically appear in this section. Do not provide actual experimental data; keep the text clearly provisional and suitable for later editing.`;
};

exports.generateDiscussion = (title, keywords) => {
  return `Act as a PhD-level academic writer. Write a Discussion section for a thesis titled: "${title}". Connect the potential findings to the broader academic context using keywords: ${safeKeywords(keywords)}. Emphasize implications, limitations, and future directions, while avoiding fabricated citations and urging the reader to verify sources.`;
};

exports.generateConclusion = (conclusion) => {
  const content = conclusion && conclusion.trim().length > 0 ? `Refine the following conclusion text: "${conclusion}".` : 'Write a formal Conclusion section that summarizes the study, its contributions, and next steps for research.';
  return `Act as a PhD-level academic writer. ${content} Maintain a formal academic tone, avoid invented citations, and keep the conclusion concise. Include a brief reminder that this draft should be reviewed and revised by a human author.`;
};

exports.generateSection = (sectionKey, title, abstract, keywords, conclusion, citationSources = []) => {
  const sectionMap = {
    introduction: exports.generateIntroduction(title, abstract, keywords),
    literatureReview: exports.generateLiterature(title, keywords, citationSources),
    problemStatement: exports.generateProblemStatement(title),
    methodology: exports.generateMethodology(title),
    results: exports.generateResultsPlaceholder(title),
    discussion: exports.generateDiscussion(title, keywords),
    conclusion: exports.generateConclusion(conclusion)
  };
  return sectionMap[sectionKey] || null;
};
