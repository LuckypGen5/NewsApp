import React, { useEffect, useCallback, useState } from 'react';
import {
  View, FlatList, StyleSheet, RefreshControl,
  Text, TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loadPosts, resetFeed } from '../store/slices/feedSlice';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import { FeedSkeleton } from '../components/SkeletonLoader';
import { colors, spacing, font, radius } from '../utils/theme';
import { Post } from '../types';

const FILTER_TABS = ['All', 'Tech', 'Science', 'Opinion', 'World'];

export default function FeedScreen() {
  const dispatch = useAppDispatch();
  const { posts, status, page, hasMore } = useAppSelector(state => state.feed);
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadPosts(1));
    }
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    dispatch(resetFeed());
    await dispatch(loadPosts(1));
    setRefreshing(false);
  }, [dispatch]);

  const handleLoadMore = useCallback(() => {
    if (status !== 'loading' && hasMore) {
      dispatch(loadPosts(page + 1));
    }
  }, [status, hasMore, page, dispatch]);

  const renderPost = useCallback(
    ({ item }: { item: Post }) => <PostCard post={item} />,
    []
  );

  const keyExtractor = useCallback((item: Post) => item.id.toString(), []);

  const renderFooter = () => {
    if (!hasMore) {
      return (
        <View style={styles.endMessage}>
          <Text style={styles.endText}>You're all caught up ✓</Text>
        </View>
      );
    }
    if (status === 'loading' && posts.length > 0) {
      return <Text style={styles.loadingMore}>Loading more...</Text>;
    }
    return null;
  };

  const renderEmpty = () => {
    if (status === 'loading') return <FeedSkeleton />;
    if (status === 'failed') {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorEmoji}>😞</Text>
          <Text style={styles.errorText}>Something went wrong.</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => dispatch(loadPosts(1))}>
            <Text style={styles.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hey, {user?.name.split(' ')[0] ?? 'there'} 👋
          </Text>
          <Text style={styles.headerTitle}>Your Feed</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.notifDot} />
          <TouchableOpacity style={styles.notifBtn}>
            <Text style={{ fontSize: 20 }}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* filter tabs */}
      <View style={styles.tabsWrapper}>
        <FlatList
          data={FILTER_TABS}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={t => t}
          contentContainerStyle={styles.tabsContainer}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.tab, activeTab === item && styles.tabActive]}
              onPress={() => setActiveTab(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabText, activeTab === item && styles.tabTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* main feed */}
      <FlatList
        data={posts}
        keyExtractor={keyExtractor}
        renderItem={renderPost}
        contentContainerStyle={styles.list}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        initialNumToRender={6}
        maxToRenderPerBatch={8}
        windowSize={10}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    flexShrink: 0,
  },
  greeting: {
    color: colors.textSecondary,
    fontSize: font.sm,
  },
  headerTitle: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerRight: {
    position: 'relative',
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  notifDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.accent,
    zIndex: 1,
    borderWidth: 2,
    borderColor: colors.bg,
  },
  tabsWrapper: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: spacing.md,
  },
  tabsContainer: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    color: colors.textSecondary,
    fontSize: font.sm,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#fff',
  },
  list: {
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  endMessage: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  endText: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  loadingMore: {
    textAlign: 'center',
    color: colors.textMuted,
    padding: spacing.md,
    fontSize: font.sm,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    gap: spacing.md,
  },
  errorEmoji: {
    fontSize: 48,
  },
  errorText: {
    color: colors.textSecondary,
    fontSize: font.md,
  },
  retryBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
});
