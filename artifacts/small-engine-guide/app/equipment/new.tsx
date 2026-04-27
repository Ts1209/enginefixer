import { Stack, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import { EquipmentForm } from "@/components/EquipmentForm";
import { useColors } from "@/hooks/useColors";
import { useEquipment } from "@/lib/equipmentContext";

export default function NewEquipmentScreen() {
  const colors = useColors();
  const router = useRouter();
  const { add } = useEquipment();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: "Add equipment",
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
          },
        }}
      />
      <EquipmentForm
        submitLabel="Add to shed"
        onSubmit={async (data) => {
          await add(data);
          router.back();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
