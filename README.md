# News Portal with Puppeteer and Lighthouse Performance Auditing

A multi-page news portal application with automated performance testing using Puppeteer and Lighthouse. This project demonstrates modern web performance optimization techniques and automated auditing to ensure fast, accessible, and high-quality user experiences.

## Features

- **Articles Listing Page**: Browse 20+ news articles with search functionality
- **Article Detail Pages**: Read full articles with rich content
- **Search Functionality**: Filter articles by keywords
- **Lazy Loading**: Optimized image loading for better performance
- **Performance Testing**: Automated Lighthouse audits for Core Web Vitals
- **Accessibility**: WCAG-compliant design with high accessibility scores

## Performance Targets

This application meets the following performance budgets:

- **Performance Score**: ≥85
- **Accessibility Score**: ≥90
- **First Contentful Paint (FCP)**: ≤2.0s
- **Largest Contentful Paint (LCP)**: ≤2.5s
- **Cumulative Layout Shift (CLS)**: ≤0.1
- **Total Blocking Time (TBT)**: ≤300ms

## Quick Start

Run the application with a single command:

```bash
npm start
```

This command will:
1. Install all dependencies
2. Start the application server on http://localhost:3000
3. Make the application accessible for testing

## Running Performance Tests

After starting the application in one terminal, open another terminal and run:

```bash
npm run test:performance
```

This will:
1. Launch headless Chrome using Puppeteer
2. Run Lighthouse audits on the articles and detail pages
3. Generate JSON reports in the `/performance-reports` directory

## Project Structure

```
.
├── public/
│   ├── index.html          # Main HTML file
│   ├── app.js              # Application JavaScript
│   ├── data.js             # Mock article data
│   └── styles.css          # Minified CSS
├── tests/
│   └── performance/
│       ├── lighthouse-articles.test.js
│       └── lighthouse-detail.test.js
├── performance-reports/    # Generated after running tests
│   ├── articles-lighthouse.json
│   └── article-detail-lighthouse.json
├── server.js               # Express server
├── package.json
└── README.md
```

## Optimization Techniques

This application implements several performance optimizations:

1. **Minified CSS**: Reduced file size for faster loading
2. **Lazy Loading Images**: Images load only when needed using `loading="lazy"`
3. **Efficient JavaScript**: Minimal, optimized vanilla JavaScript
4. **Static Assets**: Pre-compressed and optimized resources
5. **Semantic HTML**: Proper structure for better accessibility
6. **Responsive Design**: Mobile-first approach

## Routes

- `/articles` - Main articles listing page
- `/article/:id` - Individual article detail page
- `/search?q=query` - Search results page

## Testing Elements

All pages include `data-testid` attributes for automated testing:

### Articles Page
- `articles-list` - Container for article cards
- `search-input` - Search input field
- `search-button` - Search submit button
- `article-card-{id}` - Individual article cards
- `article-title-{id}` - Article titles
- `article-excerpt-{id}` - Article excerpts
- `article-link-{id}` - Article links

### Article Detail Page
- `article-title` - Article title
- `article-author` - Author name
- `article-date` - Publication date
- `article-content` - Article content
- `article-featured-image` - Featured image
- `back-to-articles` - Back navigation link

### Search Page
- `search-results-list` - Search results container
- `search-query-display` - Display of search query
- `results-count` - Number of results found

## Requirements

- Node.js (v14 or higher)
- npm (v6 or higher)

## Dependencies

- **express**: Web server framework
- **puppeteer**: Headless Chrome automation
- **lighthouse**: Performance auditing tool

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT
