// deploy.yml builds the development site (www-dev.arjancodes.com) and pull
// request previews with NOINDEX=true. Only production (www.arjancodes.com)
// may be crawled and indexed; a local build counts as production.
export const INDEXABLE = process.env.NOINDEX !== "true";
