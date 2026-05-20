const sectionHeading = {
  introduction: '1. Introduction',
  literatureReview: '2. Literature Review',
  problemStatement: '3. Problem Statement',
  methodology: '4. Methodology',
  results: '5. Results',
  discussion: '6. Discussion',
  conclusion: '7. Conclusion'
};

const formatDocument = (sections = {}, formatType = 'IEEE') => {
  const header = `Academic Draft (${formatType})\n`;
  const body = Object.entries(sections)
    .map(([key, content]) => {
      const heading = sectionHeading[key] || key;
      return `${heading}\n\n${content || 'Content not generated yet.'}`;
    })
    .join('\n\n');

  return `${header}${body}\n\nDisclaimer: This content is AI-assisted and should be reviewed.`;
};

export default { formatDocument };
