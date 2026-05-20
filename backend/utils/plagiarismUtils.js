const splitSentences = (text) => {
  return text
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
};

const findRepeatedPhrases = (text, phraseLength = 4) => {
  const words = text
    .replace(/["'()\[\],;:]/g, '')
    .split(/\s+/)
    .filter(Boolean);

  const frequency = {};
  for (let i = 0; i + phraseLength <= words.length; i += 1) {
    const phrase = words.slice(i, i + phraseLength).join(' ').toLowerCase();
    frequency[phrase] = (frequency[phrase] || 0) + 1;
  }

  return Object.entries(frequency)
    .filter(([, count]) => count > 1)
    .slice(0, 5)
    .map(([phrase, count]) => `Repeated phrase detected ${count} times: "${phrase}"`);
};

exports.findWarnings = (text) => {
  const warnings = [];
  if (!text || text.trim().length < 50) {
    return warnings;
  }

  const sentences = splitSentences(text);
  const duplicateSentences = sentences
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 30)
    .reduce((acc, sentence) => {
      const key = sentence.toLowerCase();
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

  Object.entries(duplicateSentences).forEach(([sentence, count]) => {
    if (count > 1) {
      warnings.push(`Duplicate sentence detected ${count} times: "${sentence}"`);
    }
  });

  warnings.push(...findRepeatedPhrases(text));
  return warnings.slice(0, 6);
};
