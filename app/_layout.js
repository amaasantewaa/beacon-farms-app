// app/_layout.js
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Home */}
      <Stack.Screen name="index" />

      {/* Auth group */}
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="(auth)/signup" />
    </Stack>
  );
}
