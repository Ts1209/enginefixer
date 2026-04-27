import { Feather } from "@expo/vector-icons";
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

import { useColors } from "@/hooks/useColors";
import { BRANDS, ENGINE_TYPES } from "@/lib/data";
import type { Equipment } from "@/lib/equipmentContext";

type FormData = Omit<Equipment, "id" | "createdAt" | "history">;

interface Props {
  initial?: FormData;
  submitLabel: string;
  onSubmit: (data: FormData) => Promise<void> | void;
}

export function EquipmentForm({ initial, submitLabel, onSubmit }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState(initial?.name || "");
  const [type, setType] = useState(initial?.type || ENGINE_TYPES[0]);
  const [brand, setBrand] = useState(initial?.brand || BRANDS[0]);
  const [model, setModel] = useState(initial?.model || "");
  const [serial, setSerial] = useState(initial?.serial || "");
  const [hours, setHours] = useState<string>(
    typeof initial?.hours === "number" ? String(initial.hours) : "",
  );
  const [purchaseYear, setPurchaseYear] = useState<string>(
    typeof initial?.purchaseYear === "number"
      ? String(initial.purchaseYear)
      : "",
  );
  const [notes, setNotes] = useState(initial?.notes || "");
  const [saving, setSaving] = useState(false);

  const canSave = useMemo(() => name.trim().length > 0, [name]);

  const handleSave = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    const data: FormData = {
      name: name.trim(),
      type,
      brand,
      model: model.trim() || undefined,
      serial: serial.trim() || undefined,
      hours: hours.trim() ? Number(hours) : undefined,
      purchaseYear: purchaseYear.trim() ? Number(purchaseYear) : undefined,
      notes: notes.trim() || undefined,
    };
    try {
      await onSubmit(data);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 16) + 100,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Field label="NAME" colors={colors}>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Backyard mower"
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
        </Field>

        <Field label="TYPE" colors={colors}>
          <View style={styles.chipWrap}>
            {ENGINE_TYPES.map((t) => {
              const active = t === type;
              return (
                <Pressable
                  key={t}
                  onPress={() => setType(t)}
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
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Field>

        <Field label="ENGINE BRAND" colors={colors}>
          <View style={styles.chipWrap}>
            {BRANDS.map((b) => {
              const active = b === brand;
              return (
                <Pressable
                  key={b}
                  onPress={() => setBrand(b)}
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
                    {b}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Field>

        <Field label="MODEL (OPTIONAL)" colors={colors}>
          <TextInput
            value={model}
            onChangeText={setModel}
            placeholder="e.g. Quantum 625EX"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="characters"
            style={[
              styles.input,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
              },
            ]}
          />
        </Field>

        <Field label="SERIAL # (OPTIONAL)" colors={colors}>
          <TextInput
            value={serial}
            onChangeText={setSerial}
            placeholder="e.g. 121S02-0123-F1"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="characters"
            style={[
              styles.input,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.foreground,
              },
            ]}
          />
        </Field>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Field label="HOURS" colors={colors}>
              <TextInput
                value={hours}
                onChangeText={setHours}
                keyboardType="numeric"
                placeholder="0"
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
            </Field>
          </View>
          <View style={{ flex: 1 }}>
            <Field label="YEAR" colors={colors}>
              <TextInput
                value={purchaseYear}
                onChangeText={setPurchaseYear}
                keyboardType="numeric"
                maxLength={4}
                placeholder="2022"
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
            </Field>
          </View>
        </View>

        <Field label="NOTES (OPTIONAL)" colors={colors}>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Bought used, runs strong, slight oil weep at PTO"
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
        </Field>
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
          onPress={handleSave}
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
            {saving ? "Saving…" : submitLabel}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  children,
  colors,
}: {
  label: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>
        {label}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 8,
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
    paddingLeft: 4,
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
  row: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 0,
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
