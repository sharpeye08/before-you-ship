// Every internal link on the papercraft preview stays inside the preview.
export const BASE = '/preview/papercraft';
export const to = (path: string) => (path === '/' ? BASE : `${BASE}${path}`);
