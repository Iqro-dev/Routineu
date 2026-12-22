import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function HomeScreen() {
  return (
    <StyledSafeAreaView className="bg-background flex-1">
      <View className="flex-1 items-center justify-center px-6">
        <View className="border-border bg-surface w-full max-w-md rounded-2xl border p-6">
          <Text className="text-foreground text-2xl font-bold">RoutineU</Text>
          <Text className="text-foreground-muted mt-2 text-base">Text</Text>
        </View>
      </View>
    </StyledSafeAreaView>
  );
}
