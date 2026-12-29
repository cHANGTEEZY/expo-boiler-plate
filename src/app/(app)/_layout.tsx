import { useTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';

import { TripProvider } from '@/features/home/trips';

export default function AppLayout() {
  const { colors } = useTheme();
  return (
    <TripProvider>
      <NativeTabs
        tintColor={colors.primary}
        backgroundColor={colors.background}
      >
        <NativeTabs.Trigger name="(home)">
          <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="saved">
          <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'heart', selected: 'heart.fill' }}
            md="favorite"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="trips">
          <NativeTabs.Trigger.Label>Trips</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'suitcase', selected: 'suitcase.fill' }}
            md="luggage"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'person.circle', selected: 'person.circle.fill' }}
            md="account_circle"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </TripProvider>
  );
}
