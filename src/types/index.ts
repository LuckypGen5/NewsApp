// types for the whole app
// keeping them all here so its easy to find

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
  };
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
  // these dont come from the API, we add them locally
  liked?: boolean;
  likeCount?: number;
  bookmarked?: boolean;
}

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

// for navigation
export type RootStackParamList = {
  MainTabs: undefined;
  PostDetail: { postId: number; post: Post };
  UserProfile: { userId: number };
};

export type MainTabParamList = {
  Feed: undefined;
  Search: undefined;
  Bookmarks: undefined;
  Profile: undefined;
};

// redux state shape
export interface FeedState {
  posts: Post[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  page: number;
  hasMore: boolean;
}

export interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
}
