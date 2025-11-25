export interface Theme {
  id: string;
  name: string;
  slug: string;
}

export interface Coffee {
  id: string;
  title: string;
  image?: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  summary?: string;
  complete_note?: string;
  rating?: number;
  theme: Theme[];
  user_one_id: string;
  user_two_id: string;
}

export type CoffeesResponse = {
  data: Coffee[];
  total: number;
  page: number;
  limit: number;
  available_themes: { id: string; slug: string; name: string }[];
};

export interface AddCoffeRequest {
  title: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  summary: string;
  user_one_id: string;
  user_two_id: string;
  complete_note?: string;
  rating?: number;
  theme_ids?: number[];
  image?: File | string;
}

export interface UpdateCoffeRequest {
  title: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  summary: string;
  user_one_id: string;
  user_two_id: string;
  complete_note?: string;
  rating?: number;
  theme_ids?: number[];
  image?: File | string;
}
