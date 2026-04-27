import { Feather } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { getSymptom } from "@/lib/data";

export default function SymptomDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const symptom = getSymptom(id || "");

  if (!symptom) {
    return (
      <View
        style={[
          styles.notFound,
          { backgroundColor: colors.background, paddingTop: insets.top + 80 },
        ]}
      >
        <Text style={{ color: colors.foreground, fontSize: 16 }}>
          Symptom not found.
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.primary }]}
        >
          <Text style={{ color: colors.primaryForeground }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const isWeb = Platform.OS === "web";
  const bottomPad = isWeb ? 60 : Math.max(insets.bottom, 16) + 24;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: symptom.title,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
          },
        }}
      />

      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View
            style={[
              styles.heroIcon,
              { backgroundColor: colors.destructive + "22" },
            ]}
          >
            <Feather
              name={symptom.icon as keyof typeof Feather.glyphMap}
              size={28}
              color={colors.destructive}
            />
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            {symptom.title}
          </Text>
          <Text style={[styles.heroShort, { color: colors.mutedForeground }]}>
            {symptom.short}
          </Text>
        </View>

        <View style={styles.intro}>
          <Text
            style={[
              styles.introText,
              { color: colors.mutedForeground },
            ]}
          >
            Work the list top to bottom — start with the cheapest, easiest fix
            and stop the moment the engine runs right.
          </Text>
        </View>

        <View style={styles.list}>
          {symptom.causes.map((c, i) => (
            <View
              key={i}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.num,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.numText,
                      { color: colors.primaryForeground },
                    ]}
                  >
                    {i + 1}
                  </Text>
                </View>
                <Text
                  style={[styles.cardTitle, { color: colors.foreground }]}
                >
                  {c.cause}
                </Text>
              </View>
              <View
                style={[
                  styles.fixWrap,
                  { borderTopColor: colors.border },
                ]}
              >
                <Text
                  style={[styles.fixLabel, { color: colors.primary }]}
                >
                  FIX
                </Text>
                <Text style={[styles.fixText, { color: colors.foreground }]}>
                  {c.fix}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  heroShort: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    marginTop: 6,
  },
  intro: {
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  introText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
  list: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    alignItems: "center",
  },
  num: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  numText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  cardTitle: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 20,
  },
  fixWrap: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 4,
  },
  fixLabel: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
  },
  fixText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
});
