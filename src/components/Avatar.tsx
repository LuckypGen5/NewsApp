import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getAvatarColor, font } from '../utils/theme';

interface Props {
  name: string;
  userId: number;
  size?: number;
}

// simple letter avatar — would swap for real images in production
const Avatar: React.FC<Props> = ({ name, userId, size = 38 }) => {
  const initials = name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const bg = getAvatarColor(userId);

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.36 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default Avatar;
