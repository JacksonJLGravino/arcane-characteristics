import { NativeTabs } from 'expo-router/native-tabs';

import { useApp } from '@/context/app-context';
import { copy } from '@/constants/app-copy';

export default function AppTabs() {
  const { language, palette } = useApp();
  const t = copy[language];

  return (
    <NativeTabs
      backgroundColor={palette.background}
      indicatorColor={palette.panel}
      labelStyle={{ selected: { color: palette.accentLight } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{t.generator}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>{t.library}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="saved">
        <NativeTabs.Trigger.Label>{t.saved}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
