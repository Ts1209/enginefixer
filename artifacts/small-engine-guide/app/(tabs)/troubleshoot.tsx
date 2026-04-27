import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { SYMPTOMS } from "@/lib/data";

const WEB_TOP_INSET = 67;
const WEB_BOTTOM_INSET = 84;

export default function TroubleshootScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? WEB_TOP_INSET : insets.top + 8;
  const bottomPad = isWeb
    ? WEB_BOTTOM_INSET + 16
    : Math.max(insets.bottom, 16) + 84;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: topPad,
          paddingBottom: bottomPad,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>
            DIAGNOSE
          </Text>
          <Text style={[styles.title, { color: colors.foreground }]}>
            What's wrong with it?
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Pick the symptom — get the most likely causes and the fix for each.
          </Text>
        </View>

        <View
          style={[
            styles.banner,
            {
              backgroundColor: colors.primary + "1a",
              borderColor: colors.primary + "55",
            },
          ]}
        >
          <Feather name="alert-circle" size={18} color={colors.primary} />
          <Text style={[styles.bannerText, { color: colors.foreground }]}>
            Always disconnect the spark plug wire before servicing. Work
            outdoors, away from open flame.
          </Text>
        </View>

        <SectionHeader title="Common symptoms" />

        <View style={styles.list}>
          {SYMPTOMS.map((s) => (
            <CategoryCard
              key={s.id}
              title={s.title}
              short={s.short}
              icon={s.icon}
              badge={`${s.causes.length} likely causes`}
              onPress={() =>
                router.push({
                  pathname: "/symptom/[id]",
                  params: { id: s.id },
                })
              }
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 6,
  },
  eyebrow: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    marginTop: 2,
  },
  banner: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 22,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    lineHeight: 18,
  },
  list: {
    paddingHorizontal: 16,
    gap: 10,
  },
});
