import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { SPECS } from "@/lib/data";

const WEB_TOP_INSET = 67;
const WEB_BOTTOM_INSET = 84;

export default function SpecsScreen() {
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
            QUICK REFERENCE
          </Text>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Specs & intervals.
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Numbers you reach for over and over. Your engine's manual always
            wins — these are typical values for the most common small engines.
          </Text>
        </View>

        <View style={styles.list}>
          {SPECS.map((group) => (
            <View
              key={group.title}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={[styles.cardTitle, { color: colors.foreground }]}
              >
                {group.title}
              </Text>
              <View style={{ height: 8 }} />
              {group.rows.map((row, idx) => (
                <View
                  key={row.label}
                  style={[
                    styles.row,
                    idx > 0
                      ? {
                          borderTopWidth: StyleSheet.hairlineWidth,
                          borderTopColor: colors.border,
                        }
                      : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.rowLabel,
                      { color: colors.mutedForeground },
                    ]}
                  >
                    {row.label}
                  </Text>
                  <Text
                    style={[styles.rowValue, { color: colors.foreground }]}
                  >
                    {row.value}
                  </Text>
                </View>
              ))}
            </View>
          ))}

          <View
            style={[
              styles.note,
              {
                backgroundColor: colors.muted,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
              Always confirm specifications in your engine's owner manual or on
              the engine ID tag. Equipment varies by year and model.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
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
  list: {
    paddingHorizontal: 16,
    gap: 14,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  rowLabel: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    flex: 1,
  },
  rowValue: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    textAlign: "right",
  },
  note: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  noteText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
});
