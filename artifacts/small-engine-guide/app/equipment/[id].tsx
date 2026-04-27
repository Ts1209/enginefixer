import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { getTopic } from "@/lib/data";
import { useEquipment } from "@/lib/equipmentContext";

export default function EquipmentDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { getById, remove, removeService } = useEquipment();

  const item = getById(id || "");

  if (!item) {
    return (
      <View
        style={[
          styles.notFound,
          { backgroundColor: colors.background, paddingTop: insets.top + 80 },
        ]}
      >
        <Text style={{ color: colors.foreground, fontSize: 16 }}>
          Equipment not found.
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

  const onDelete = () => {
    if (Platform.OS === "web") {
      // Alert isn't reliable on web; just confirm via JS
      // eslint-disable-next-line no-alert
      const ok = window.confirm(`Delete ${item.name}? This cannot be undone.`);
      if (ok) {
        void remove(item.id).then(() => router.back());
      }
      return;
    }
    Alert.alert("Delete equipment?", `${item.name} and its history will be removed.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          if (Platform.OS !== "web") {
            await Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Warning,
            );
          }
          await remove(item.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: item.name,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
          },
          headerRight: () => (
            <Pressable onPress={onDelete} hitSlop={10}>
              <Feather name="trash-2" size={20} color={colors.destructive} />
            </Pressable>
          ),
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
              { backgroundColor: colors.primary + "1f" },
            ]}
          >
            <Feather name="settings" size={28} color={colors.primary} />
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            {item.name}
          </Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            {item.brand} · {item.type}
            {item.model ? ` · ${item.model}` : ""}
          </Text>

          <View style={styles.metaGrid}>
            {typeof item.hours === "number" ? (
              <MetaTile
                label="Hours"
                value={`${item.hours}`}
                icon="clock"
                colors={colors}
              />
            ) : null}
            {item.purchaseYear ? (
              <MetaTile
                label="Year"
                value={`${item.purchaseYear}`}
                icon="calendar"
                colors={colors}
              />
            ) : null}
            {item.serial ? (
              <MetaTile
                label="Serial"
                value={item.serial}
                icon="hash"
                colors={colors}
              />
            ) : null}
            <MetaTile
              label="Services"
              value={`${item.history.length}`}
              icon="tool"
              colors={colors}
            />
          </View>

          {item.notes ? (
            <View
              style={[
                styles.notes,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.notesLabel, { color: colors.mutedForeground }]}>
                NOTES
              </Text>
              <Text style={[styles.notesText, { color: colors.foreground }]}>
                {item.notes}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.sectionHead}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Service history
          </Text>
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/equipment/log-service",
                params: { equipmentId: item.id },
              })
            }
            style={({ pressed }) => [
              styles.addBtn,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Feather name="plus" size={14} color={colors.primaryForeground} />
            <Text
              style={[styles.addBtnText, { color: colors.primaryForeground }]}
            >
              Log service
            </Text>
          </Pressable>
        </View>

        {item.history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: colors.secondary, borderColor: colors.border },
              ]}
            >
              <Feather
                name="tool"
                size={22}
                color={colors.mutedForeground}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No service logged yet
            </Text>
            <Text
              style={[
                styles.emptyMessage,
                { color: colors.mutedForeground },
              ]}
            >
              Log oil changes, plug swaps, and repairs to build a complete
              history for this machine.
            </Text>
          </View>
        ) : (
          <View style={styles.historyList}>
            {item.history.map((h) => {
              const topic = getTopic(h.topicId);
              return (
                <View
                  key={h.id}
                  style={[
                    styles.histCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.histIcon,
                      { backgroundColor: colors.primary + "1f" },
                    ]}
                  >
                    <Feather
                      name={
                        (topic?.icon ||
                          "tool") as keyof typeof Feather.glyphMap
                      }
                      size={16}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[styles.histTitle, { color: colors.foreground }]}
                    >
                      {topic?.title || "Service"}
                    </Text>
                    <Text
                      style={[
                        styles.histSub,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      {formatDate(h.date)}
                      {typeof h.hours === "number"
                        ? ` · ${h.hours} hr`
                        : ""}
                    </Text>
                    {h.notes ? (
                      <Text
                        style={[styles.histNotes, { color: colors.foreground }]}
                      >
                        {h.notes}
                      </Text>
                    ) : null}
                  </View>
                  <Pressable
                    onPress={() => removeService(item.id, h.id)}
                    hitSlop={8}
                  >
                    <Feather
                      name="x"
                      size={16}
                      color={colors.mutedForeground}
                    />
                  </Pressable>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function MetaTile({
  label,
  value,
  icon,
  colors,
}: {
  label: string;
  value: string;
  icon: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View
      style={[
        styles.metaTile,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Feather
        name={icon as keyof typeof Feather.glyphMap}
        size={14}
        color={colors.mutedForeground}
      />
      <Text
        numberOfLines={1}
        style={[styles.metaLabel, { color: colors.mutedForeground }]}
      >
        {label}
      </Text>
      <Text
        numberOfLines={1}
        style={[styles.metaValue, { color: colors.foreground }]}
      >
        {value}
      </Text>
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
  hero: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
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
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.4,
    lineHeight: 30,
  },
  heroSub: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginTop: 6,
  },
  metaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 18,
  },
  metaTile: {
    minWidth: "47%",
    flexGrow: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  metaLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 2,
  },
  metaValue: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  notes: {
    marginTop: 14,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  notesLabel: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
  },
  notesText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 18,
    marginBottom: 10,
    gap: 12,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: "Inter_700Bold",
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
  emptyHistory: {
    alignItems: "center",
    paddingHorizontal: 40,
    paddingVertical: 24,
    gap: 8,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginBottom: 6,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emptyMessage: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
    textAlign: "center",
  },
  historyList: {
    paddingHorizontal: 16,
    gap: 10,
  },
  histCard: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "flex-start",
  },
  histIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  histTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  histSub: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  histNotes: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
    marginTop: 6,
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
