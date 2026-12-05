export type CastMember = {
  character: string;
  credit_id: string;
  id: number;
  name: string;
  profile_path: string | null;
};

export type Credits = {
  cast: CastMember[];
};

export type Genre = {
  id: number;
  name: string;
};

export type Video = {
  id: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
};

export type Videos = {
  results: Video[];
};

// List responses
export type GenreListResponse = {
  genres: Genre[];
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};
