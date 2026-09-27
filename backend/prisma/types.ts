export type CsvUser = {
  id: number;
  firstname: string;
  lastname?: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CsvPoster = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  width: number;
  height: number;
  price: number;
  stock: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CsvGenre = {
  id: number;
  title: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CsvPosterGenre = { genreId: number; posterId: number };
export type CsvCartline = {
  id: number;
  userId: number;
  posterId: number;
  quantity: number;
  createdAt?: Date;
  updatedAt?: Date;
};
export type CsvUserRating = {
  id: number;
  userId: number;
  posterId: number;
  rating: number;
  comment?: string;
  createdAt?: Date;
  updatedAt?: Date;
};
