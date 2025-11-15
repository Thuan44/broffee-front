export interface Coffee {
  id: string;
  title: string;
  image: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  summary?: string;
  complete_note: string;
  rating: number;
}

export type CoffeesResponse = Coffee[];
