import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack } from "expo-router";
import React from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import {
  useShoppingList,
  type ShoppingItem,
} from "@/lib/shoppingListContext";

type Colors = ReturnType<typeof useColors>;

export default function ShoppingListScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {
    items,
    toggle,
    remove,
    clearChecked,
    clearAll,
    count,
    pendingCount,
  } = useShoppingList();

  const checkedCount = count - pendingCount;

  const handleClearChecked = () => {
    if (checkedCount === 0) return;
    Alert.alert(
      "Clear bought items?",
      `Remove ${checkedCount} checked item${checkedCount === 1 ? "" : "s"} from your list.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: () => clearChecked() },
      ],
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      "Clear entire list?",
      "This removes every item from your shopping list.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear all",
          style: "destructive",
          onPress: () => clearAll(),
        },
      ],
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: "Parts to buy",
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerTitleStyle: {
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
          },
          headerRight: () =>
            count > 0 ? (
              <Pressable onPress={handleClearAll} hitSlop={10}>
                <Feather
                  name="trash-2"
                  size={18}
                  color={colors.mutedForeground}
                />
              </Pressable>
            ) : null,
        }}
      />

      {count === 0 ? (
        <View style={styles.empty}>
          <View
            style={[
              styles.emptyIcon,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather
              name="shopping-bag"
              size={32}
              color={colors.mutedForeground}
            />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Nothing on your list
          </Text>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
            Open any procedure and tap the + on a part to add it here.
          </Text>
        </View>
      ) : (
        <>
          <View
            style={[styles.summary, { borderBottomColor: colors.border }]}
          >
            <Text
              style={[styles.summaryText, { color: colors.mutedForeground }]}
            >
              {pendingCount} to buy
              {checkedCount > 0 ? ` · ${checkedCount} bought` : ""}
            </Text>
            {checkedCount > 0 ? (
              <Pressable onPress={handleClearChecked} hitSlop={6}>
                <Text style={[styles.clearLink, { color: colors.primary }]}>
                  Clear bought
                </Text>
              </Pressable>
            ) : null}
          </View>
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            contentContainerStyle={{
              padding: 16,
              paddingBottom: Math.max(insets.bottom, 16) + 24,
              gap: 8,
            }}
            renderItem={({ item }) => (
              <ShoppingRow
                item={item}
                colors={colors}
                onToggle={() => {
                  if (Platform.OS !== "web") Haptics.selectionAsync();
                  toggle(item.id);
                }}
                onRemove={() => remove(item.id)}
              />
            )}
          />
        </>
      )}
    </View>
  );
}

function ShoppingRow({
  item,
  colors,
  onToggle,
  onRemove,
}: {
  item: ShoppingItem;
  colors: Colors;
  onToggle: () => void;
  onRemove: () => void;
}) {
  return (
    <View
      style={[
        styles.row,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        style={[
          styles.checkbox,
          {
            borderColor: item.checked ? colors.primary : colors.border,
            backgroundColor: item.checked ? colors.primary : "transparent",
          },
        ]}
      >
        {item.checked ? (
          <Feather name="check" size={14} color={colors.primaryForeground} />
        ) : null}
      </Pressable>
      <Pressable onPress={onToggle} style={styles.rowBody}>
        <Text
          style={[
            styles.itemName,
            {
              color: colors.foreground,
              textDecorationLine: item.checked ? "line-through" : "none",
              opacity: item.checked ? 0.55 : 1,
            },
          ]}
        >
          {item.name}
        </Text>
        {item.detail ? (
          <Text
            style={[
              styles.itemDetail,
              {
                color: colors.mutedForeground,
                opacity: item.checked ? 0.5 : 1,
              },
            ]}
          >
            {item.detail}
          </Text>
        ) : null}
        {item.options && item.options.length > 0 ? (
          <View style={styles.chips}>
            {item.options.map((o) => (
              <View
                key={o}
                style={[
                  styles.chip,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: colors.foreground,
                      opacity: item.checked ? 0.5 : 1,
                    },
                  ]}
                >
                  {o}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
        {item.topicTitle ? (
          <Text
            style={[styles.itemSource, { color: colors.mutedForeground }]}
            numberOfLines={1}
          >
            From: {item.topicTitle}
          </Text>
        ) : null}
      </Pressable>
      <Pressable onPress={onRemove} hitSlop={8} style={styles.removeBtn}>
        <Feather name="x" size={16} color={colors.mutedForeground} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  summaryText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  clearLink: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  rowBody: { flex: 1, gap: 6 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  itemName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 19,
  },
  itemDetail: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 2,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  itemSource: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  removeBtn: {
    padding: 4,
    marginTop: 2,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 14,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    textAlign: "center",
  },
});
