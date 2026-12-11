import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function HomeScreen() {
  return (
    <StyledSafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-full max-w-md rounded-2xl border border-border bg-surface p-6">
          <Text className="text-2xl font-bold text-foreground">RoutineU</Text>
          <Text className="mt-2 text-base text-foreground-muted">
            Text
          </Text>
        </View>
      </View>
    </StyledSafeAreaView>
  );
}
