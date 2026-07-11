export type NextFetchOptions = {
  revalidate?: number | false;
  tags?: string[];
};

export type ApiFetchOptions = RequestInit & {
  next?: NextFetchOptions;
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};
