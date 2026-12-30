# Yashasvi’s portfolio

The production domain is [www.yasv.win](https://www.yasv.win/). Use Node.js 22 and run `npm ci` to install dependencies.

## Build and check search visibility

Run `npm run build` and then `npm run check:seo`. The first command compiles React and writes complete HTML for the portfolio, the MoviesDB case study, the gallery and the 404 page. It generates `build/sitemap.xml` and an optional `build/llms.txt` directory. The second command reads the production files without running browser JavaScript and checks page metadata, links, JSON-LD and gallery images. Run `CI=true npm test -- --runInBand` for the interaction tests.

Page titles and descriptions live in `src/site.js`. Keep the visible content and `src/PageMetadata.js` consistent when changing roles, links or projects. The 1200 × 630 JPEGs in `public/previews/` are static snapshots of the three page headers. Refresh them when the content changes.

Each gallery record in `src/AppComponents/Photos/selected-rows.json` needs a local WebP preview under `public/photos`, its width and height, descriptive alt text and a full-size URL for the lightbox. Strip location metadata from previews before publishing them.

## Deployment and indexing

1. Deploy the contents of `build/` using the included Vercel configuration. Keep `www.yasv.win` as the primary production domain. Check that `yasv.win` redirects to it and that there is no conflicting reverse redirect in the dashboard.
2. Open `/`, `/projects/moviesdb` and `/photo` directly. Each should return HTTP 200 and its own HTML source. Check that `/robots.txt` returns text, `/sitemap.xml` returns XML and a nonexistent page returns HTTP 404. A catch-all rewrite to the homepage would break these checks.
3. Review [Vercel Firewall traffic and bot settings](https://vercel.com/docs/bot-management) for blocked or challenged search crawlers. Check verified Googlebot, Bingbot, [OAI-SearchBot](https://developers.openai.com/api/docs/bots), Claude-SearchBot and [PerplexityBot](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). A challenge to a generic HTTP client alone cannot establish what verified bots receive.
4. Submit [the sitemap](https://www.yasv.win/sitemap.xml) in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Use [URL Inspection](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) to test the live pages, check the canonical URL and request indexing. Check the homepage in [Rich Results Test](https://search.google.com/test/rich-results).
5. Monitor indexing and queries in Search Console. Google describes its [AI search requirements](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and how they relate to ordinary search indexing.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
