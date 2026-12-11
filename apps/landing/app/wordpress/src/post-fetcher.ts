import axios from 'axios';

export interface Post {
	id: string;
	title: string;
	image: string | null;
	date: string;
	link: string;
}

export interface SiteConfig {
	apiRoot: string;
}

export interface PostsConfig {
	limit?: number;
	/**
	 * Comma-separated term slugs, as in https://wevis.info/tag/<slug>/
	 */
	tag?: string;
	category?: string;
}

export const createPostsFetcher =
	({ apiRoot }: SiteConfig) =>
	async ({ limit = 6, tag = '', category = '' }: PostsConfig = {}): Promise<
		Post[]
	> => {
		const { data } = await axios.get<Post[]>(apiRoot, {
			params: { tag, category, limit },
		});

		return data.map((post) => ({
			...post,
			date: new Date(post.date).toLocaleDateString('th-TH', {
				dateStyle: 'long',
			}),
		}));
	};
