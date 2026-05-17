export interface Competition {
  name: string;
  country: string;
  year: number;
  winner: string;
  runnerup: string;
}

export interface ApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: Competition[];
}