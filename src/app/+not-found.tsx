import { router, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/button';

export default function NotFoundScreen() {
  const { t } = useTranslation();

  return (
    <>
      <Stack.Screen options={{ title: t('notFound.title') }} />
      <View className="flex-1 justify-center bg-background px-6">
        <EmptyState
          title={t('notFound.title')}
          action={
            <Button
              title={t('notFound.goHome')}
              className="px-8"
              onPress={() => router.replace('/')}
            />
          }
        />
      </View>
    </>
  );
}
