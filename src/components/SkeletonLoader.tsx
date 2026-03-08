import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../utils/theme';

const SkeletonBox = ({ width, height, style }: any) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        { width, height, backgroundColor: colors.border, borderRadius: radius.sm, opacity },
        style,
      ]}
    />
  );
};

// skeleton for a single post card
const PostCardSkeleton = () => (
  <View style={styles.card}>
    <View style={styles.header}>
      <SkeletonBox width={40} height={40} style={{ borderRadius: 20 }} />
      <View style={{ flex: 1, marginLeft: spacing.sm, gap: 6 }}>
        <SkeletonBox width="60%" height={12} />
        <SkeletonBox width="35%" height={10} />
      </View>
    </View>
    <View style={{ gap: 6, marginTop: spacing.md }}>
      <SkeletonBox width="95%" height={13} />
      <SkeletonBox width="80%" height={13} />
      <SkeletonBox width="60%" height={13} />
    </View>
    <View style={styles.footer}>
      <SkeletonBox width={60} height={24} style={{ borderRadius: radius.full }} />
      <SkeletonBox width={60} height={24} style={{ borderRadius: radius.full }} />
      <SkeletonBox width={60} height={24} style={{ borderRadius: radius.full }} />
    </View>
  </View>
);

export const FeedSkeleton = () => (
  <View>
    {[1, 2, 3, 4].map(i => (
      <PostCardSkeleton key={i} />
    ))}
  </View>
);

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
});
