import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text variant="title">{t('home.title')}</Text>
      <Text variant="body" className="mt-2 text-ink-2">
        {t('home.welcome')}
      </Text>
    </View>
  );
}
