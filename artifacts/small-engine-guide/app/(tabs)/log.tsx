import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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

import { EmptyState } from "@/components/EmptyState";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { useEquipment } from "@/lib/equipmentContext";

const WEB_TOP_INSET = 67;
const WEB_BOTTOM_INSET = 84;

export default function LogScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { equipment } = useEquipment();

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
            MY GEAR
          </Text>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Your equipment shed.
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Track each engine and the work you've done on it.
          </Text>
        </View>

        <SectionHeader
          title="Equipment"
          subtitle={
            equipment.length === 0
              ? "Nothing here yet"
              : `${equipment.length} machine${equipment.length === 1 ? "" : "s"}`
          }
          action={
            <Pressable
              onPress={() => router.push("/equipment/new")}
              style={({ pressed }) => [
                styles.addBtn,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Feather
                name="plus"
                size={16}
                color={colors.primaryForeground}
              />
              <Text
                style={[
                  styles.addBtnText,
                  { color: colors.primaryForeground },
                ]}
              >
                Add
              </Text>
            </Pressable>
          }
        />

        {equipment.length === 0 ? (
          <EmptyState
            icon="settings"
            title="No equipment added"
            message="Add your mower, generator, trimmer, or anything else with a small engine to start tracking service."
            actionLabel="Add equipment"
            onAction={() => router.push("/equipment/new")}
          />
        ) : (
          <View style={styles.list}>
            {equipment.map((e) => {
              const last = e.history[0];
              return (
                <Pressable
                  key={e.id}
                  onPress={() =>
                    router.push({
                      pathname: "/equipment/[id]",
                      params: { id: e.id },
                    })
                  }
                  style={({ pressed }) => [
                    styles.card,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      opacity: pressed ? 0.88 : 1,
                    },
                  ]}
                >
                  <View style={styles.cardHeader}>
                    <View
                      style={[
                        styles.iconWrap,
                        { backgroundColor: colors.primary + "1f" },
                      ]}
                    >
                      <Feather
                        name="settings"
                        size={20}
                        color={colors.primary}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.cardTitle,
                          { color: colors.foreground },
                        ]}
                      >
                        {e.name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.cardSub,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        {e.brand} · {e.type}
                        {e.model ? ` · ${e.model}` : ""}
                      </Text>
                    </View>
                    <Feather
                      name="chevron-right"
                      size={18}
                      color={colors.mutedForeground}
                    />
                  </View>

                  <View style={styles.metaRow}>
                    {typeof e.hours === "number" ? (
                      <View style={styles.metaItem}>
                        <Feather
                          name="clock"
                          size={12}
                          color={colors.mutedForeground}
                        />
                        <Text
                          style={[
                            styles.metaText,
                            { color: colors.mutedForeground },
                          ]}
                        >
                          {e.hours} hr
                        </Text>
                      </View>
                    ) : null}
                    <View style={styles.metaItem}>
                      <Feather
                        name="tool"
                        size={12}
                        color={colors.mutedForeground}
                      />
                      <Text
                        style={[
                          styles.metaText,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        {e.history.length} service
                        {e.history.length === 1 ? "" : "s"}
                      </Text>
                    </View>
                    {last ? (
                      <View style={styles.metaItem}>
                        <Feather
                          name="calendar"
                          size={12}
                          color={colors.mutedForeground}
                        />
                        <Text
                          style={[
                            styles.metaText,
                            { color: colors.mutedForeground },
                          ]}
                        >
                          Last: {formatDate(last.date)}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  addBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  list: {
    paddingHorizontal: 16,
    gap: 10,
  },
  card: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  cardSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginLeft: 52,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
