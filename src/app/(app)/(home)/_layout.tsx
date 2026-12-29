import { Stack } from 'expo-router/stack';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerLargeTitleEnabled: true,
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Explore' }} />
    </Stack>
  );
}
