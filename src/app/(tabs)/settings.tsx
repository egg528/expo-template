import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

export default function SettingsScreen() {
  const { t } = useTranslation();

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text variant="title">{t('settings.title')}</Text>
      <Text variant="body" className="mt-2 text-ink-2">
        {t('settings.description')}
      </Text>
    </View>
  );
}
