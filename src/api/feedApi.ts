import { Post, User, Comment } from '../types';
import { MOCK_POSTS, MOCK_USERS, MOCK_COMMENTS } from './mockData';

// simulating network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// posts
export const fetchPosts = async (page = 1, limit = 10): Promise<Post[]> => {
  await delay(500);
  const start = (page - 1) * limit;
  return MOCK_POSTS.slice(start, start + limit);
};

export const fetchPostById = async (id: number): Promise<Post> => {
  await delay(200);
  const post = MOCK_POSTS.find(p => p.id === id);
  if (!post) throw new Error('Post not found');
  return post;
};

export const fetchCommentsByPost = async (postId: number): Promise<Comment[]> => {
  await delay(300);
  return MOCK_COMMENTS.filter(c => c.postId === postId);
};

// users
export const fetchUserById = async (id: number): Promise<User> => {
  await delay(200);
  const user = MOCK_USERS.find(u => u.id === id);
  // fallback to first user if id not found (for testing profiles)
  return user || MOCK_USERS[0];
};

export const fetchPostsByUser = async (userId: number): Promise<Post[]> => {
  await delay(300);
  return MOCK_POSTS.filter(p => p.userId === userId);
};

export const fetchAllUsers = async (): Promise<User[]> => {
  await delay(300);
  return MOCK_USERS;
};
