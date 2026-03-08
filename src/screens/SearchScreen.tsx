import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TextInput, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../hooks/redux';
import PostCard from '../components/PostCard';
import { Post } from '../types';
import { colors, spacing, font, radius } from '../utils/theme';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const allPosts = useAppSelector(state => state.feed.posts);

  // filter posts with redux selector pattern
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return allPosts.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
    );
  }, [query, allPosts]);

  const renderItem = ({ item }: { item: Post }) => <PostCard post={item} />;

  const renderEmpty = () => {
    if (!query.trim()) {
      return (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderEmoji}>🔍</Text>
          <Text style={styles.placeholderTitle}>Search stories</Text>
          <Text style={styles.placeholderSub}>
            Search through your loaded posts by title or content
          </Text>
          {allPosts.length === 0 && (
            <Text style={styles.hint}>
              (scroll through your feed first to load posts)
            </Text>
          )}
        </View>
      );
    }
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderEmoji}>😕</Text>
        <Text style={styles.placeholderTitle}>No results for "{query}"</Text>
        <Text style={styles.placeholderSub}>Try different keywords</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* search bar */}
      <View style={styles.searchRow}>
        <View style={[styles.searchBox, focused && styles.searchBoxFocused]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search posts..."
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* results count */}
      {query.trim().length > 0 && (
        <Text style={styles.resultCount}>
          {results.length} result{results.length !== 1 ? 's' : ''}
        </Text>
      )}

      <FlatList
        data={results}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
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
  searchRow: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  searchBoxFocused: {
    borderColor: colors.primary,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: font.base,
  },
  clearBtn: {
    color: colors.textMuted,
    fontSize: 14,
    padding: 4,
  },
  resultCount: {
    color: colors.textMuted,
    fontSize: font.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  list: {
    flexGrow: 1,
    paddingBottom: spacing.xxl,
  },
  placeholder: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  placeholderEmoji: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  placeholderTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '700',
    textAlign: 'center',
  },
  placeholderSub: {
    color: colors.textSecondary,
    fontSize: font.base,
    textAlign: 'center',
    lineHeight: 20,
  },
  hint: {
    color: colors.textMuted,
    fontSize: font.sm,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
