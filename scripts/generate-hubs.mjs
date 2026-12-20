import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GAMES_DATA,
  BLOG_ARTICLES,
  GENRE_METADATA,
  TAG_METADATA,
  buildPlayHtml,
  buildArticleHtml,
  buildGenreHtml,
  buildTagHtml,
  buildGenresIndexHtml,
  buildTagsIndexHtml,
} from '../hub-builder.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const gamesDir = path.join(ROOT_DIR, 'games');
const tagsDir = path.join(ROOT_DIR, 'tags');
const playPagesDir = path.join(ROOT_DIR, 'play-pages');
const articlePagesDir = path.join(ROOT_DIR, 'article-pages');

fs.mkdirSync(gamesDir, { recursive: true });
fs.mkdirSync(tagsDir, { recursive: true });
fs.mkdirSync(playPagesDir, { recursive: true });
fs.mkdirSync(articlePagesDir, { recursive: true });

fs.writeFileSync(path.join(gamesDir, 'index.html'), buildGenresIndexHtml(), 'utf8');
let hubCount = 1;

for (const genre of GENRE_METADATA) {
  const html = buildGenreHtml(genre.slug);
  if (html) {
    fs.writeFileSync(path.join(gamesDir, `${genre.slug}.html`), html, 'utf8');
    hubCount++;
  }
}

fs.writeFileSync(path.join(tagsDir, 'index.html'), buildTagsIndexHtml(), 'utf8');
hubCount++;

for (const tag of TAG_METADATA) {
  const html = buildTagHtml(tag.slug);
  if (html) {
    fs.writeFileSync(path.join(tagsDir, `${tag.slug}.html`), html, 'utf8');
    hubCount++;
  }
}

let playCount = 0;
for (const game of GAMES_DATA) {
  const html = buildPlayHtml(game.slug);
  if (html) {
    fs.writeFileSync(path.join(playPagesDir, `${game.slug.toLowerCase()}.html`), html, 'utf8');
    playCount++;
  }
}

let articleCount = 0;
for (const article of BLOG_ARTICLES) {
  const html = buildArticleHtml(article.id);
  if (html) {
    fs.writeFileSync(path.join(articlePagesDir, `${article.id.toLowerCase()}.html`), html, 'utf8');
    articleCount++;
  }
}

console.log(`Generated ${hubCount} hub pages, ${playCount} pre-rendered game pages, and ${articleCount} pre-rendered article pages.`);
