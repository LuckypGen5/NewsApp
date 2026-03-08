import React, { memo } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Post, RootStackParamList } from '../types';
import { useAppDispatch } from '../hooks/redux';
import { toggleLike, toggleBookmark } from '../store/slices/feedSlice';
import Avatar from './Avatar';
import { colors, spacing, radius, font } from '../utils/theme';
import { MOCK_USERS } from '../api/mockData';

// tag categories to make posts feel like real topics
const TAGS = ['Tech', 'Science', 'World', 'Opinion', 'Culture', 'Business', 'Health', 'Sports'];
const TAG_COLORS = [
  colors.tag1, colors.tag2, colors.tag3, colors.tag4,
  colors.tag5, '#F97316', '#10B981', '#3B82F6',
];

const getTag = (id: number) => TAGS[id % TAGS.length];
const getTagColor = (id: number) => TAG_COLORS[id % TAG_COLORS.length];

interface Props {
  post: Post;
  onPress?: () => void;
}

const PostCard: React.FC<Props> = ({ post, onPress }) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const user = MOCK_USERS.find(u => u.id === post.userId) || MOCK_USERS[0];
  const authorName = user.name;
  const tag = getTag(post.id);
  const tagColor = getTagColor(post.id);

  const handleLike = () => dispatch(toggleLike(post.id));
  const handleBookmark = () => dispatch(toggleBookmark(post.id));

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      navigation.navigate('PostDetail', { postId: post.id, post });
    }
  };

  const handleAuthorPress = () => {
    navigation.navigate('UserProfile', { userId: post.userId });
  };

  // clean up the title — API returns lowercase, we capitalize it
  const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);
  const preview = post.body.length > 100 ? post.body.slice(0, 100) + '...' : post.body;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={handlePress}
    >
      {/* header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.authorRow} onPress={handleAuthorPress} activeOpacity={0.7}>
          <Avatar name={authorName} userId={post.userId} size={36} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{authorName}</Text>
            <Text style={styles.authorHandle}>@{authorName.toLowerCase().replace(' ', '_')}</Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.tag, { backgroundColor: tagColor + '22', borderColor: tagColor + '55' }]}>
          <Text style={[styles.tagText, { color: tagColor }]}>{tag}</Text>
        </View>
      </View>

      {/* content */}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{preview}</Text>

      {/* actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLike} activeOpacity={0.7}>
          <Text style={[styles.actionIcon, post.liked && { color: colors.accent }]}>
            {post.liked ? '♥' : '♡'}
          </Text>
          <Text style={[styles.actionCount, post.liked && { color: colors.accent }]}>
            {post.likeCount}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('PostDetail', { postId: post.id, post })}
          activeOpacity={0.7}
        >
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionCount}>5</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={handleBookmark} activeOpacity={0.7}>
          <Text style={[styles.actionIcon, post.bookmarked && { color: colors.primary }]}>
            {post.bookmarked ? '🔖' : '🏷️'}
          </Text>
        </TouchableOpacity>

        <View style={{ flex: 1 }} />
        <Text style={styles.readTime}>{Math.ceil(post.body.length / 200)} min read</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPressed: {
    opacity: 0.85,
    backgroundColor: colors.surfaceElevated,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorInfo: {
    marginLeft: spacing.sm,
  },
  authorName: {
    color: colors.text,
    fontSize: font.base,
    fontWeight: '600',
  },
  authorHandle: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: spacing.xs,
    letterSpacing: -0.2,
  },
  body: {
    color: colors.textSecondary,
    fontSize: font.base,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  actionIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  actionCount: {
    color: colors.textSecondary,
    fontSize: font.sm,
    fontWeight: '500',
  },
  readTime: {
    color: colors.textMuted,
    fontSize: 11,
  },
});

// memo so FlatList doesnt re-render cards that havent changed
export default memo(PostCard);
