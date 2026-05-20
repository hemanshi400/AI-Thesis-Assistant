exports.formatDocument = (content, formatType = 'IEEE') => {
  const header = `Academic Draft (${formatType} format)`;
  const styleNotes = {
    IEEE: 'Use numbered headings and formal structure.',
    APA: 'Use title-case headings and academic prose.',
    MLA: 'Use clear section headings and concise narrative.',
    custom: 'Use clean academic layout.'
  };

  return `${header}\n\n${styleNotes[formatType] || styleNotes.custom}\n\n${content}`;
};
