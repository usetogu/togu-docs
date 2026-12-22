'use client';
import { createOpenAPIPage } from 'fumadocs-openapi/ui';

// No playground: the API does not take requests from pages on other sites.
export const OpenAPIPage = createOpenAPIPage({ playground: { enabled: false } });
