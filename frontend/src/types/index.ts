export type Genre = {
  id: number;
  title: string;
  slug: string;
};

export type PosterGenre = {
  genreId: number;
  posterId: number;
  genre: Genre;
};

export type Poster = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  width: number;
  height: number;
  price: number;
  stock: number;
  genres?: PosterGenre[];
};

export type CartItem = {
  poster: Poster;
  quantity: number;
};
