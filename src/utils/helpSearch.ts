import type { HelpArticle, HelpCategory } from '../data/helpData';

export interface HelpSearchResult {
  articles: HelpArticle[];
  query: string;
  category: HelpCategory;
}

export function filterHelpArticles(
  articles: HelpArticle[],
  query: string,
  category: HelpCategory,
): HelpSearchResult {
  const trimmed = query.trim().toLowerCase();
  const terms = trimmed.split(/\s+/).filter(Boolean);

  const byCategory =
    category === 'All'
      ? articles
      : articles.filter((article) => article.category === category);

  if (terms.length === 0) {
    return {
      articles: byCategory,
      query,
      category,
    };
  }

  const scored = byCategory
    .map((article) => {
      const qLower = article.question.toLowerCase();
      const sLower = article.summary.toLowerCase();
      const bodyLower = article.answer.join(' ').toLowerCase();
      const kwLower = article.keywords.join(' ').toLowerCase();
      const catLower = article.category.toLowerCase();

      let score = 0;
      let matchedTerms = 0;

      for (const term of terms) {
        let termMatched = false;
        if (qLower.includes(term)) {
          score += 6;
          termMatched = true;
        }
        if (kwLower.includes(term)) {
          score += 5;
          termMatched = true;
        }
        if (sLower.includes(term)) {
          score += 3;
          termMatched = true;
        }
        if (bodyLower.includes(term)) {
          score += 2;
          termMatched = true;
        }
        if (catLower.includes(term)) {
          score += 2;
          termMatched = true;
        }
        if (termMatched) matchedTerms += 1;
      }

      // Require every query term to match somewhere for crisp, trustworthy search
      if (matchedTerms < terms.length) {
        return { article, score: 0 };
      }

      if (qLower.includes(trimmed)) {
        score += 4;
      }

      return { article, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    articles: scored.map((entry) => entry.article),
    query,
    category,
  };
}
