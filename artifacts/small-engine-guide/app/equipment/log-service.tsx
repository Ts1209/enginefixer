import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { useColors } from "@/hooks/useColors";
import { TOPICS } from "@/lib/data";
import { useEquipment } from "@/lib/equipmentContext";

export default function LogServiceScreen() {
  const params = useLocalSearchParams<{
    equipmentId?: string;
    topicId?: string;
  }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { equipment, logService } = useEquipment();

  const [equipmentId, setEquipmentId] = useState<string>(
    params.equipmentId || equipment[0]?.id || "",
  );
  const [topicId, setTopicId] = useState<string>(
    params.topicId || TOPICS[0]?.id || "",
  );
  const [hours, setHours] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const canSave = useMemo(
    () => Boolean(equipmentId) && Boolean(topicId),
    [equipmentId, topicId],
  );

  const onSave = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    if (Platform.OS !== "web") {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    const numericHours = hours.trim() ? Number(hours) : undefined;
    await logService(equipmentId, {
      date: new Date().toISOString(),
      topicId,
      hours: Number.isFinite(numericHours) ? numericHours : undefined,
      notes: notes.trim() || undefined,
    });
    setSaving(false);
    router.back();
  };

  if (equipment.length === 0) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            title: "Log service",
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.foreground,
            headerTitleStyle: {
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
            },
          }}
        />
        <View style={{ paddingTop: 60 }}>
          <EmptyState
            icon="settings"
            title="Add equipment first"
            message="You need to add at least one piece of equipment before you can log a service entry."
            actionLabel="Add equipment"
            onAction={() => router.replace("/equipment/new")}
          />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <Stack.Screen
        options={{
          title: "Log service",
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
          },
        }}
      />

      <ScrollView
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 16) + 100,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            EQUIPMENT
          </Text>
          <View style={styles.chipWrap}>
            {equipment.map((e) => {
              const active = e.id === equipmentId;
              return (
                <Pressable
                  key={e.id}
                  onPress={() => setEquipmentId(e.id)}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.card,
                      borderColor: active ? colors.primary : colors.border,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: active
                          ? colors.primaryForeground
                          : colors.foreground,
                      },
                    ]}
                  >
                    {e.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            SERVICE TYPE
          </Text>
          <View style={styles.chipWrap}>
            {TOPICS.map((t) => {
              const active = t.id === topicId;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => setTopicId(t.id)}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.card,
                      borderColor: active ? colors.primary : colors.border,
                      opacity: pressed ? 0.85 : 1,
                      flexDirection: "row",
                      gap: 6,
                      alignItems: "center",
                    },
                  ]}
                >
                  <Feather
                    name={t.icon as keyof typeof Feather.glyphMap}
                    size={13}
                    color={
                      active ? colors.primaryForeground : colors.primary
                    }
                  />
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: active
                          ? colors.primaryForeground
                          : colors.foreground,
                      },
                    ]}
                  >
                    {t.title}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            HOURS ON ENGINE (OPTIONAL)
          </Text>
          <TextInput
            value={hours}
            onChangeText={setHours}
            keyboardType="numeric"
            placeholder="e.g. 47"
            placeholderTextColor={colors.mutedForeground}
            style={[
              styles.input,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
              },
            ]}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            NOTES (OPTIONAL)
          </Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Used 10W-30 synthetic, replaced filter"
            placeholderTextColor={colors.mutedForeground}
            multiline
            style={[
              styles.input,
              styles.textarea,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
              },
            ]}
          />
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <Pressable
          onPress={onSave}
          disabled={!canSave || saving}
          style={({ pressed }) => [
            styles.saveBtn,
            {
              backgroundColor: canSave ? colors.primary : colors.secondary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Feather
            name="check"
            size={18}
            color={
              canSave ? colors.primaryForeground : colors.mutedForeground
            }
          />
          <Text
            style={[
              styles.saveText,
              {
                color: canSave
                  ? colors.primaryForeground
                  : colors.mutedForeground,
              },
            ]}
          >
            {saving ? "Saving…" : "Save service entry"}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  section: {
    paddingHorizontal: 16,
    paddingTop: 18,
    gap: 10,
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
    paddingLeft: 4,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  textarea: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 15,
    borderRadius: 14,
  },
  saveText: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
});
