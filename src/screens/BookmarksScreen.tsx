import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../hooks/redux';
import PostCard from '../components/PostCard';
import { Post } from '../types';
import { colors, spacing, font } from '../utils/theme';

export default function BookmarksScreen() {
  const bookmarked = useAppSelector(state =>
    state.feed.posts.filter(p => p.bookmarked)
  );

  const renderEmpty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyEmoji}>🏷️</Text>
      <Text style={styles.emptyTitle}>No bookmarks yet</Text>
      <Text style={styles.emptySub}>
        Tap the bookmark icon on any post to save it here
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved</Text>
        {bookmarked.length > 0 && (
          <Text style={styles.count}>{bookmarked.length} posts</Text>
        )}
      </View>

      <FlatList
        data={bookmarked}
        keyExtractor={(item: Post) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.list}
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
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  count: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  list: {
    flexGrow: 1,
    paddingBottom: spacing.xxl,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '700',
  },
  emptySub: {
    color: colors.textSecondary,
    fontSize: font.base,
    textAlign: 'center',
    lineHeight: 20,
  },
});
