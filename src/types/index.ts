export interface Dish {
  id: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
  image: string;
  imageBlur?: string;
  featured: boolean;
  journalPost: string | null;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  excerpt: string;
  tags: string[];
  dishId: string | null;
  readTime: string;
  content?: string;
}
