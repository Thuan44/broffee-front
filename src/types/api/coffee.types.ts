export interface Coffee {
  id: string;
  location: string;
  date: string;
  start_time: string;
  end_time: string;
  summary?: string;
  complete_note: string;
  rating: number;
}

export interface CoffeeResponse {
  coffee: Coffee;
}
