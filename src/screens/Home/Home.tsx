import { Spaces } from '@/src/components/Spaces';
import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { AuthContext } from '@/src/contexts/AuthContext';
import { useAppTheme } from '@/src/contexts/ThemeContext';
import normalize from '@/src/utils/Normalize.util';
import { Colors, Images, Sizes } from '@constants/index';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Button, IconButton } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

const HEADER_MAX_HEIGHT = 240;
const HEADER_MIN_HEIGHT = 80;
const HEADER_SCROLL_DISTANCE =
  HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

export default function ProfileScreen() {
  const authCtx = useContext(AuthContext);
  const { theme, toggleTheme } = useAppTheme();

  const scrollY = useSharedValue(0);

  const signOut = () => {
    authCtx.signOut();
  }

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // 🔹 Big header height
  const bigHeaderStyle = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, HEADER_SCROLL_DISTANCE],
      [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
      Extrapolate.CLAMP
    );

    return { height };
  });

  // 🔹 Small top header fade in
  const smallHeaderStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, HEADER_SCROLL_DISTANCE],
      [0, 1],
      Extrapolate.CLAMP
    );

    return { opacity };
  });

  return (
    <ThemedView style={styles.container}>
      {/* 🔹 SMALL STICKY HEADER */}
      <Animated.View style={[styles.smallHeader, {
        backgroundColor: Colors[theme].background,
      }, smallHeaderStyle]}>
        <ThemedText type='header'>{authCtx.user?.name}</ThemedText>
      </Animated.View>

      {/* 🔹 BIG COLLAPSING HEADER */}
      <Animated.View style={[styles.bigHeader, bigHeaderStyle]}>
        <Image
          source={Images.headerBg}
          style={styles.image}
          // resizeMode='cover'
        />
        <Animated.View>
          <Image
            source={Images.appIcon}
            style={styles.avatar}
          />
          <ThemedText type='header' style={styles.name} txtColor='white'>{authCtx.user?.name}</ThemedText>
          <ThemedText type='subtitle' style={styles.username}>{authCtx.user?.email}</ThemedText>
          <Spaces />
        </Animated.View>
      </Animated.View>

      {/* 🔹 SCROLL CONTENT */}
      <Animated.ScrollView
        contentContainerStyle={{
          paddingTop: HEADER_MAX_HEIGHT + 20,
          paddingHorizontal: 16,
        }}
        scrollEventThrottle={16}
        onScroll={onScroll}
      >
        <Button 
          mode='contained' 
          buttonColor={Colors[theme].primary} 
          style={styles.btnSignOut}
          onPress={signOut}
        >
          Sign Out
        </Button>
        <Spaces />
        {Array.from({ length: 10 }).map((_, i) => (
          <View key={i} style={[styles.card, { backgroundColor: Colors[theme].card}]}>
            <ThemedText style={styles.cardText}>
              Item {i + 1}
            </ThemedText>
          </View>
        ))}
      </Animated.ScrollView>
      <IconButton
        icon={() => {
          if (theme === 'light') return <MaterialIcons name="dark-mode" size={Sizes.icon} color='gray' />;
          return <MaterialIcons name="light-mode" size={Sizes.icon} color='yellow' />;
        }}
        style={styles.themedBtn}
        onPress={() => {
          toggleTheme();
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  btnSignOut: {
    borderRadius: Sizes.radius,
  },
  container: {
    flex: 1,
  },
  image: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
  },
  themedBtn: {
    position: 'absolute',
    top: normalize(20),
    right: normalize(20),
    zIndex: 1111,
  },
  /* BIG HEADER */
  bigHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 5,
  },
  avatar: {
    width: normalize(96),
    height: normalize(96),
    borderRadius: normalize(48),
    borderWidth: 3,
    borderColor: '#38bdf8',
    marginBottom: 8,
    alignSelf: 'center',
  },
  name: {
    textAlign: 'center',
  },
  username: {
    textAlign: 'center',
  },

  /* SMALL HEADER */
  smallHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_MIN_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },

  /* CONTENT */
  card: {
    borderRadius: Sizes.radius,
    padding: Sizes.padding,
    marginBottom: Sizes.gap,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  cardText: {
  },
});

