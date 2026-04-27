import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { getTopic, type PartItem } from "@/lib/data";
import { useShoppingList } from "@/lib/shoppingListContext";

export default function TopicDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topic = getTopic(id || "");
  const { add, removeByName, isInList } = useShoppingList();

  if (!topic) {
    return (
      <View
        style={[
          styles.notFound,
          { backgroundColor: colors.background, paddingTop: insets.top + 80 },
        ]}
      >
        <Text style={{ color: colors.foreground, fontSize: 16 }}>
          Procedure not found.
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
          title: topic.title,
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
              { backgroundColor: colors.primary + "1f" },
            ]}
          >
            <Feather
              name={topic.icon as keyof typeof Feather.glyphMap}
              size={28}
              color={colors.primary}
            />
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            {topic.title}
          </Text>
          <Text style={[styles.heroShort, { color: colors.mutedForeground }]}>
            {topic.short}
          </Text>

          <View style={styles.statsRow}>
            <Stat
              icon="clock"
              label="Time"
              value={`${topic.timeMinutes} min`}
              colors={colors}
            />
            <Stat
              icon="bar-chart-2"
              label="Skill"
              value={
                topic.difficulty.charAt(0).toUpperCase() +
                topic.difficulty.slice(1)
              }
              colors={colors}
            />
            <Stat
              icon="repeat"
              label="Interval"
              value={
                topic.intervalHours > 0
                  ? `${topic.intervalHours} hr`
                  : "As needed"
              }
              colors={colors}
            />
          </View>
        </View>

        <Section title="Tools you need" colors={colors}>
          {topic.tools.map((t) => (
            <BulletItem key={t} text={t} colors={colors} icon="check" />
          ))}
        </Section>

        <Section
          title="Parts & supplies"
          colors={colors}
          headerRight={
            <Pressable
              onPress={() => {
                if (Platform.OS !== "web") Haptics.selectionAsync();
                topic.parts.forEach((p) => {
                  if (!isInList(p.name, topic.id)) {
                    add({
                      name: p.name,
                      detail: p.detail,
                      options: p.options,
                      topicId: topic.id,
                      topicTitle: topic.title,
                    });
                  }
                });
              }}
              hitSlop={6}
              style={styles.addAllBtn}
            >
              <Feather name="shopping-bag" size={13} color={colors.primary} />
              <Text style={[styles.addAllText, { color: colors.primary }]}>
                Add all
              </Text>
            </Pressable>
          }
        >
          {topic.parts.map((p) => (
            <PartCard
              key={p.name}
              part={p}
              colors={colors}
              inList={isInList(p.name, topic.id)}
              onAdd={() =>
                add({
                  name: p.name,
                  detail: p.detail,
                  options: p.options,
                  topicId: topic.id,
                  topicTitle: topic.title,
                })
              }
              onRemove={() => removeByName(p.name, topic.id)}
            />
          ))}
        </Section>

        <Section title="Step by step" colors={colors}>
          {topic.steps.map((s, i) => (
            <View
              key={i}
              style={[
                styles.step,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.stepNum,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Text
                  style={[
                    styles.stepNumText,
                    { color: colors.primaryForeground },
                  ]}
                >
                  {i + 1}
                </Text>
              </View>
              <Text
                style={[styles.stepText, { color: colors.foreground }]}
              >
                {s}
              </Text>
            </View>
          ))}
        </Section>

        <Section title="Pro tips" colors={colors}>
          {topic.tips.map((t, i) => (
            <View
              key={i}
              style={[
                styles.tip,
                {
                  backgroundColor: colors.primary + "12",
                  borderColor: colors.primary + "55",
                },
              ]}
            >
              <Feather name="zap" size={14} color={colors.primary} />
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                {t}
              </Text>
            </View>
          ))}
        </Section>

        <View style={styles.footerWrap}>
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }
              router.push({
                pathname: "/equipment/log-service",
                params: { topicId: topic.id },
              });
            }}
            style={({ pressed }) => [
              styles.cta,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <Feather
              name="check-circle"
              size={18}
              color={colors.primaryForeground}
            />
            <Text
              style={[styles.ctaText, { color: colors.primaryForeground }]}
            >
              Log this service
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({
  icon,
  label,
  value,
  colors,
}: {
  icon: string;
  label: string;
  value: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View
      style={[
        styles.stat,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Feather
        name={icon as keyof typeof Feather.glyphMap}
        size={14}
        color={colors.mutedForeground}
      />
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
        {label}
      </Text>
      <Text style={[styles.statValue, { color: colors.foreground }]}>
        {value}
      </Text>
    </View>
  );
}

function Section({
  title,
  children,
  colors,
  headerRight,
}: {
  title: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  headerRight?: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.foreground },
          ]}
        >
          {title}
        </Text>
        {headerRight}
      </View>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function PartCard({
  part,
  colors,
  inList,
  onAdd,
  onRemove,
}: {
  part: PartItem;
  colors: ReturnType<typeof useColors>;
  inList: boolean;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <View
      style={[
        styles.partCard,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.partHead}>
        <Feather name="package" size={14} color={colors.primary} />
        <Text
          style={[styles.partName, { color: colors.foreground }]}
          numberOfLines={2}
        >
          {part.name}
        </Text>
        <Pressable
          onPress={() => {
            if (Platform.OS !== "web") Haptics.selectionAsync();
            if (inList) onRemove();
            else onAdd();
          }}
          hitSlop={8}
          style={[
            styles.partAddBtn,
            {
              backgroundColor: inList ? colors.primary : "transparent",
              borderColor: inList ? colors.primary : colors.border,
            },
          ]}
        >
          <Feather
            name={inList ? "check" : "plus"}
            size={14}
            color={inList ? colors.primaryForeground : colors.foreground}
          />
        </Pressable>
      </View>
      {part.detail ? (
        <Text style={[styles.partDetail, { color: colors.mutedForeground }]}>
          {part.detail}
        </Text>
      ) : null}
      {part.options && part.options.length > 0 ? (
        <View style={styles.partChips}>
          {part.options.map((o) => (
            <View
              key={o}
              style={[
                styles.partChip,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={[styles.partChipText, { color: colors.foreground }]}
              >
                {o}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function BulletItem({
  text,
  colors,
  icon,
}: {
  text: string;
  colors: ReturnType<typeof useColors>;
  icon: string;
}) {
  return (
    <View
      style={[
        styles.bullet,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Feather
        name={icon as keyof typeof Feather.glyphMap}
        size={14}
        color={colors.primary}
      />
      <Text style={[styles.bulletText, { color: colors.foreground }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 18,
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
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 18,
  },
  stat: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 2,
  },
  statValue: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.2,
  },
  addAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  addAllText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  sectionBody: {
    gap: 8,
  },
  partCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  partHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  partName: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 19,
  },
  partAddBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  partDetail: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
    paddingLeft: 24,
  },
  partChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    paddingLeft: 24,
  },
  partChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  partChipText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  bullet: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  step: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  stepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  stepNumText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 21,
  },
  tip: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "flex-start",
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    lineHeight: 19,
  },
  footerWrap: {
    paddingHorizontal: 16,
    marginTop: 28,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 14,
  },
  ctaText: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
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
