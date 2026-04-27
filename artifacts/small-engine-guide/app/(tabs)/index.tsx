import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { TOPICS } from "@/lib/data";
import { useShoppingList } from "@/lib/shoppingListContext";

const WEB_TOP_INSET = 67;
const WEB_BOTTOM_INSET = 84;

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const { count: shoppingCount } = useShoppingList();

  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? WEB_TOP_INSET : insets.top + 8;
  const bottomPad = isWeb
    ? WEB_BOTTOM_INSET + 16
    : Math.max(insets.bottom, 16) + 84;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOPICS;
    return TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        t.tools.some((x) => x.toLowerCase().includes(q)),
    );
  }, [query]);

  const featured = TOPICS.slice(0, 3);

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
          <View style={styles.headerTopRow}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              SMALL ENGINE GUIDE
            </Text>
            <Pressable
              onPress={() => router.push("/shopping-list")}
              hitSlop={10}
              style={[
                styles.bagBtn,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Feather
                name="shopping-bag"
                size={18}
                color={colors.foreground}
              />
              {shoppingCount > 0 ? (
                <View
                  style={[
                    styles.bagBadge,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.bagBadgeText,
                      { color: colors.primaryForeground },
                    ]}
                  >
                    {shoppingCount > 99 ? "99+" : shoppingCount}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          </View>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Fix it yourself.
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Step-by-step service for any 4-stroke or 2-stroke small engine —
            mowers, trimmers, generators, snow blowers, and more.
          </Text>
        </View>

        <View
          style={[
            styles.searchWrap,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="search" size={18} color={colors.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search a procedure or tool..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
            autoCorrect={false}
            autoCapitalize="none"
          />
          {query ? (
            <Pressable onPress={() => setQuery("")} hitSlop={10}>
              <Feather name="x" size={18} color={colors.mutedForeground} />
            </Pressable>
          ) : null}
        </View>

        {!query ? (
          <>
            <SectionHeader
              title="Quick fixes"
              subtitle="Most common service jobs"
            />
            <View style={styles.featuredRow}>
              {featured.map((t) => (
                <Pressable
                  key={t.id}
                  onPress={() =>
                    router.push({
                      pathname: "/topic/[id]",
                      params: { id: t.id },
                    })
                  }
                  style={({ pressed }) => [
                    styles.featuredCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.featuredIcon,
                      { backgroundColor: colors.primary },
                    ]}
                  >
                    <Feather
                      name={t.icon as keyof typeof Feather.glyphMap}
                      size={20}
                      color={colors.primaryForeground}
                    />
                  </View>
                  <Text
                    numberOfLines={2}
                    style={[
                      styles.featuredTitle,
                      { color: colors.foreground },
                    ]}
                  >
                    {t.title}
                  </Text>
                  <Text
                    style={[
                      styles.featuredMeta,
                      { color: colors.mutedForeground },
                    ]}
                  >
                    {t.timeMinutes} min · {t.difficulty}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        <SectionHeader
          title={query ? "Results" : "All procedures"}
          subtitle={
            query
              ? `${filtered.length} match${filtered.length === 1 ? "" : "es"}`
              : "Tap any item for the full walkthrough"
          }
        />

        <View style={styles.list}>
          {filtered.length === 0 ? (
            <View
              style={[
                styles.emptyMini,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Feather
                name="search"
                size={20}
                color={colors.mutedForeground}
              />
              <Text
                style={[styles.emptyMiniText, { color: colors.mutedForeground }]}
              >
                No procedures match "{query}"
              </Text>
            </View>
          ) : (
            filtered.map((t) => (
              <CategoryCard
                key={t.id}
                title={t.title}
                short={t.short}
                icon={t.icon}
                badge={
                  t.intervalHours > 0
                    ? `Every ${t.intervalHours} hr · ${t.timeMinutes} min`
                    : `${t.difficulty} · ${t.timeMinutes} min`
                }
                onPress={() =>
                  router.push({
                    pathname: "/topic/[id]",
                    params: { id: t.id },
                  })
                }
              />
            ))
          )}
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
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bagBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bagBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  bagBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
  },
  eyebrow: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 34,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    marginTop: 2,
  },
  searchWrap: {
    marginHorizontal: 16,
    marginTop: 6,
    marginBottom: 22,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
  featuredRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 28,
  },
  featuredCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
    minHeight: 130,
    justifyContent: "space-between",
  },
  featuredIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 18,
  },
  featuredMeta: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  list: {
    paddingHorizontal: 16,
    gap: 10,
  },
  emptyMini: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  emptyMiniText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
