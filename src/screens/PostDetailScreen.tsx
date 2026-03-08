import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Comment } from '../types';
import { fetchCommentsByPost } from '../api/feedApi';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleLike, toggleBookmark } from '../store/slices/feedSlice';
import Avatar from '../components/Avatar';
import { colors, spacing, font, radius } from '../utils/theme';
import { MOCK_USERS } from '../api/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'PostDetail'>;

export default function PostDetailScreen({ route, navigation }: Props) {
  const { postId, post: initialPost } = route.params;
  const dispatch = useAppDispatch();

  // try to get latest state from redux (handles likes from feed screen)
  const livePost = useAppSelector(state =>
    state.feed.posts.find(p => p.id === postId)
  );
  const post = livePost ?? initialPost;

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');

  const user = MOCK_USERS.find(u => u.id === post.userId) || MOCK_USERS[0];
  const authorName = user.name;
  const title = post.title.charAt(0).toUpperCase() + post.title.slice(1);

  useEffect(() => {
    navigation.setOptions({ title: 'Post' });
    loadComments();
  }, []);

  const loadComments = async () => {
    try {
      const data = await fetchCommentsByPost(postId);
      setComments(data);
    } catch (e) {
      console.error('failed to load comments', e);
    } finally {
      setLoading(false);
    }
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.comment}>
      <Avatar
        name={item.name}
        userId={item.id}
        size={32}
      />
      <View style={styles.commentContent}>
        <View style={styles.commentHeader}>
          <Text style={styles.commentName}>{item.name}</Text>
          <Text style={styles.commentEmail}>{item.email}</Text>
        </View>
        <Text style={styles.commentBody}>{item.body}</Text>
      </View>
    </View>
  );

  const ListHeader = () => (
    <View>
      {/* post body */}
      <View style={styles.postContainer}>
        <TouchableOpacity
          style={styles.authorRow}
          onPress={() => navigation.navigate('UserProfile', { userId: post.userId })}
        >
          <Avatar name={authorName} userId={post.userId} size={44} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{authorName}</Text>
            <Text style={styles.authorHandle}>
              @{authorName.toLowerCase().replace(' ', '_')} · 2h ago
            </Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.postTitle}>{title}</Text>
        <Text style={styles.postBody}>{post.body}</Text>

        {/* stats */}
        <View style={styles.stats}>
          <Text style={styles.statText}>
            <Text style={styles.statNum}>{post.likeCount}</Text> likes
          </Text>
          <Text style={styles.statText}>
            <Text style={styles.statNum}>{comments.length}</Text> comments
          </Text>
        </View>

        {/* actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, post.liked && styles.actionBtnActive]}
            onPress={() => dispatch(toggleLike(post.id))}
          >
            <Text style={styles.actionIcon}>{post.liked ? '♥' : '♡'}</Text>
            <Text style={[styles.actionLabel, post.liked && { color: colors.accent }]}>
              Like
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => dispatch(toggleBookmark(post.id))}
          >
            <Text style={styles.actionIcon}>{post.bookmarked ? '🔖' : '🏷️'}</Text>
            <Text style={[styles.actionLabel, post.bookmarked && { color: colors.primary }]}>
              Save
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>↗️</Text>
            <Text style={styles.actionLabel}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* comments header */}
      <View style={styles.commentsHeader}>
        <Text style={styles.commentsTitle}>Comments</Text>
        {loading && <ActivityIndicator size="small" color={colors.primary} />}
      </View>

      {/* reply input */}
      <View style={styles.replyRow}>
        <TextInput
          style={styles.replyInput}
          placeholder="Write a comment..."
          placeholderTextColor={colors.textMuted}
          value={replyText}
          onChangeText={setReplyText}
          multiline
        />
        {replyText.length > 0 && (
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => setReplyText('')}
          >
            <Text style={styles.sendBtnText}>Post</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={comments}
        keyExtractor={item => item.id.toString()}
        renderItem={renderComment}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
  postContainer: {
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  authorInfo: {
    marginLeft: spacing.sm,
  },
  authorName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  authorHandle: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  postTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
    lineHeight: 26,
    marginBottom: spacing.sm,
    letterSpacing: -0.3,
  },
  postBody: {
    color: colors.textSecondary,
    fontSize: font.base,
    lineHeight: 22,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  statText: {
    color: colors.textSecondary,
    fontSize: font.sm,
  },
  statNum: {
    color: colors.text,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  actionBtnActive: {
    backgroundColor: colors.accentMuted,
  },
  actionIcon: {
    fontSize: 16,
  },
  actionLabel: {
    color: colors.textSecondary,
    fontSize: font.sm,
    fontWeight: '600',
  },
  commentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  commentsTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  replyInput: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontSize: font.base,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: 100,
  },
  sendBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sendBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: font.sm,
  },
  comment: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  commentName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
  },
  commentEmail: {
    color: colors.textMuted,
    fontSize: 11,
  },
  commentBody: {
    color: colors.textSecondary,
    fontSize: font.sm,
    lineHeight: 18,
  },
});
