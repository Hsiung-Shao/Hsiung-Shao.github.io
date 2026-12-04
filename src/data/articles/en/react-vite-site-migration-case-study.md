## Scope first

This post won't mention the client's name, the site content, sales data or management processes. It only covers the problems that any project might run into, which I met while moving a site from its original framework to React and Vite.

If you're also about to move a content site to a different framework, these are some things you can check first.

## Routing moves from the server to the browser

After switching frameworks, the page routing that the server used to handle for you is now done by the browser. Besides setting up React Router, you also need to add an SPA fallback on the static hosting side, otherwise someone opening a deeper URL directly will see a 404. This is easy to miss, because clicking through from the home page works fine.

## Think about public pages and the admin area separately

Public pages need to read content reliably, while the admin area needs login and permissions. Both can share the same data source, but don't apply the same access assumptions to them. Blocking routes in the frontend also can't replace data rules on the backend.

## Images and SEO are part of the move too

Image compression, size limits, metadata, sitemap and canonical URLs all need to be checked again before going live. All features working doesn't mean the move is finished. A public site also has to load properly, be shareable, and be able to get indexed by search engines.
