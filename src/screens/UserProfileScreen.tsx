import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, User, Post } from '../types';
import { fetchUserById, fetchPostsByUser } from '../api/feedApi';
import PostCard from '../components/PostCard';
import Avatar from '../components/Avatar';
import { colors, spacing, font, radius, getAvatarColor } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'UserProfile'>;

export default function UserProfileScreen({ route, navigation }: Props) {
  const { userId } = route.params;
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      const [userData, userPosts] = await Promise.all([
        fetchUserById(userId),
        fetchPostsByUser(userId),
      ]);
      setUser(userData);
      setPosts(userPosts);
      navigation.setOptions({ title: userData.name });
    } catch (e) {
      console.error('profile load failed', e);
    } finally {
      setLoading(false);
    }
  };

  const accentColor = getAvatarColor(userId);

  const ProfileHeader = () => {
    if (!user) return null;

    // make up some stats so the profile looks populated
    const followerCount = (userId * 137 + 42) % 9800 + 200;
    const followingCount = (userId * 53 + 18) % 600 + 50;

    return (
      <View>
        {/* cover */}
        <View style={[styles.cover, { backgroundColor: accentColor + '33' }]} />

        <View style={styles.profileSection}>
          <View style={styles.avatarRow}>
            <Avatar name={user.name} userId={userId} size={72} />
            <TouchableOpacity
              style={[
                styles.followBtn,
                following && { backgroundColor: 'transparent', borderColor: colors.border },
              ]}
              onPress={() => setFollowing(f => !f)}
            >
              <Text style={[styles.followBtnText, following && { color: colors.textSecondary }]}>
                {following ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.bio}>{user.company.catchPhrase}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.meta}>🌐 {user.website}</Text>
            <Text style={styles.meta}>📍 {user.address.city}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{posts.length}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={[styles.stat, styles.statDivider]}>
              <Text style={styles.statNum}>{followerCount.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{followingCount}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
        </View>

        <View style={styles.postsLabel}>
          <Text style={styles.postsLabelText}>Posts</Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={ProfileHeader}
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  cover: {
    height: 100,
  },
  profileSection: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: -36,
    marginBottom: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  username: {
    color: colors.textMuted,
    fontSize: font.base,
    marginBottom: spacing.sm,
  },
  bio: {
    color: colors.textSecondary,
    fontSize: font.base,
    lineHeight: 20,
    marginBottom: spacing.sm,
    fontStyle: 'italic',
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  meta: {
    color: colors.textSecondary,
    fontSize: font.sm,
  },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
  },
  statNum: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: font.sm,
    marginTop: 2,
  },
  followBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  followBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: font.sm,
  },
  postsLabel: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  postsLabelText: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  list: {
    paddingBottom: spacing.xxl,
  },
});
