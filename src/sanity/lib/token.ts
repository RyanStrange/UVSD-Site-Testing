// A Sanity API token with Viewer rights, used only on the server: by the draft-mode
// route to check the Presentation tool's preview secret, and to read unpublished
// drafts while previewing. Never import this from client code.
export const readToken = process.env.SANITY_API_READ_TOKEN;
