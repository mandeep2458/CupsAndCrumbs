type Category =
  | 'Coffee'
  | 'Breakfast'
  | 'Bakery';

export type FilterCategory =
  | 'Popular'
  | 'All'
  | Category;
export type MenuItem = {
  id: number;
  category: Category;
  name: string;
  price: number;
  description: string;
  image: string;
  badge: string;
};