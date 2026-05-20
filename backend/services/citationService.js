const axios = require('axios');

const CROSSREF_API_URL = 'https://api.crossref.org/works';

const formatAuthors = (authors = []) => {
  return authors
    .map((author) => {
      const parts = [];
      if (author.given) parts.push(author.given);
      if (author.family) parts.push(author.family);
      return parts.join(' ');
    })
    .filter(Boolean)
    .join(', ');
};

exports.searchCitations = async (query, maxResults = 5) => {
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return [];
  }

  const params = {
    'query.bibliographic': query,
    rows: maxResults,
    sort: 'relevance'
  };

  const response = await axios.get(CROSSREF_API_URL, { params });
  const items = response.data?.message?.items || [];

  return items.map((item) => ({
    title: item.title?.[0] || 'Untitled',
    authors: formatAuthors(item.author),
    year: item['published-print']?.['date-parts']?.[0]?.[0] || item['published-online']?.['date-parts']?.[0]?.[0] || 'n.d.',
    source: item['container-title']?.[0] || item.publisher || 'Unknown source',
    doi: item.DOI || '',
    url: item.URL || ''
  }));
};
