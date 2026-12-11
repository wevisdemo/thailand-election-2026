import { createPostsFetcher } from './post-fetcher';
import type { Post, SiteConfig } from './post-fetcher';

const weVisConfig: SiteConfig = {
	apiRoot: 'https://wevis.info/api/posts/',
};

export type { Post };

export const fetchWeVisPosts = createPostsFetcher(weVisConfig);
