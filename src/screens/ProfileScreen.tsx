import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useAppSelector } from '../hooks/redux';
import Avatar from '../components/Avatar';
import { colors, spacing, font, radius, getAvatarColor } from '../utils/theme';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const posts = useAppSelector(state => state.feed.posts);
  const bookmarked = posts.filter(p => p.bookmarked).length;
  const liked = posts.filter(p => p.liked).length;

  if (!user) return null;

  const accentColor = getAvatarColor(user.id);

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: signOut },
    ]);
  };

  const SettingRow = ({ icon, label, value, onPress }: any) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.6}>
      <Text style={styles.settingIcon}>{icon}</Text>
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={{ flex: 1 }} />
      {value && <Text style={styles.settingValue}>{value}</Text>}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* profile card */}
        <View style={styles.profileCard}>
          <View style={[styles.coverStrip, { backgroundColor: accentColor + '44' }]} />
          <View style={styles.profileBody}>
            <Avatar name={user.name} userId={user.id} size={68} />
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.username}>@{user.username}</Text>
            <Text style={styles.email}>{user.email}</Text>
            <Text style={styles.company}>{user.company.name}</Text>
          </View>

          {/* activity summary */}
          <View style={styles.activityRow}>
            <View style={styles.activityItem}>
              <Text style={styles.activityNum}>{posts.length}</Text>
              <Text style={styles.activityLabel}>Loaded</Text>
            </View>
            <View style={[styles.activityItem, styles.activityDivider]}>
              <Text style={styles.activityNum}>{liked}</Text>
              <Text style={styles.activityLabel}>Liked</Text>
            </View>
            <View style={styles.activityItem}>
              <Text style={styles.activityNum}>{bookmarked}</Text>
              <Text style={styles.activityLabel}>Saved</Text>
            </View>
          </View>
        </View>

        {/* account section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsCard}>
            <SettingRow icon="👤" label="Edit profile" />
            <SettingRow icon="🔔" label="Notifications" />
            <SettingRow icon="🔒" label="Privacy" />
          </View>
        </View>

        {/* preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.settingsCard}>
            <SettingRow icon="🌙" label="Dark mode" value="On" />
            <SettingRow icon="🌐" label="Language" value="English" />
            <SettingRow icon="📱" label="App version" value="1.0.0" />
          </View>
        </View>

        {/* sign out */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  profileCard: {
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  coverStrip: {
    height: 60,
  },
  profileBody: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    marginTop: -34,
  },
  name: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
    marginTop: spacing.sm,
    letterSpacing: -0.3,
  },
  username: {
    color: colors.textMuted,
    fontSize: font.base,
    marginBottom: 4,
  },
  email: {
    color: colors.textSecondary,
    fontSize: font.sm,
  },
  company: {
    color: colors.primary,
    fontSize: font.sm,
    fontWeight: '600',
    marginTop: 4,
  },
  activityRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.md,
  },
  activityItem: {
    flex: 1,
    alignItems: 'center',
  },
  activityDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
  },
  activityNum: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
  },
  activityLabel: {
    color: colors.textSecondary,
    fontSize: font.sm,
    marginTop: 2,
  },
  section: {
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: font.sm,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  settingIcon: {
    fontSize: 18,
    width: 28,
  },
  settingLabel: {
    color: colors.text,
    fontSize: font.base,
  },
  settingValue: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginRight: spacing.xs,
  },
  chevron: {
    color: colors.textMuted,
    fontSize: 20,
  },
  signOutBtn: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.accent + '55',
  },
  signOutText: {
    color: colors.accent,
    fontSize: font.base,
    fontWeight: '700',
  },
});
