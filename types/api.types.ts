export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ApiObject {
  id: string;
  name: string;
  data: {
    [key: string]: unknown;
  };
}