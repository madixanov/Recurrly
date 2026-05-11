import "@/global.css";
import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreView } from "react-native-safe-area-context";
import { styled } from "nativewind";

const SafeAreaView = styled(RNSafeAreView);

export default function App() {
    return (
        <SafeAreaView className="flex-1 bg-background p-5">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>

            <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">
                Get to Onboarding
            </Link>

            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">
                Go to SignIn
            </Link>

            <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">
                Go to Sign Up
            </Link>

            <Link href={{
                pathname: "/subscriptions/[id]",
                params: { id: "claude-max" },
            }}>
                Claude Max Subscription
            </Link>
        </SafeAreaView>
    );
} 