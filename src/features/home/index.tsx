import { MenuView } from "@expo/ui/community/menu";
import BeachIcon from "@hugeicons/core-free-icons/BeachIcon";
import City01Icon from "@hugeicons/core-free-icons/City01Icon";
import CottageIcon from "@hugeicons/core-free-icons/CottageIcon";
import FavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon";
import Home01Icon from "@hugeicons/core-free-icons/Home01Icon";
import House02Icon from "@hugeicons/core-free-icons/House02Icon";
import Luggage01Icon from "@hugeicons/core-free-icons/Luggage01Icon";
import PoolIcon from "@hugeicons/core-free-icons/PoolIcon";
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import Sorting01Icon from "@hugeicons/core-free-icons/Sorting01Icon";
import StarIcon from "@hugeicons/core-free-icons/StarIcon";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Image } from "expo-image";
import { router, useTheme } from "expo-router";
import { Stack } from "expo-router/stack";
import { Button } from "heroui-native/button";
import { useState, type ReactNode } from "react";
import {
  FlatList,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";

import { haptics } from "@/lib/haptics";

import { StayDetails } from "./stay-details";
import { stays, type Stay } from "./stays";
import { useTrips } from "./trips";

const categories = [
  ["All stays", Home01Icon],
  ["Cabins", CottageIcon],
  ["Coastal", BeachIcon],
  ["Pools", PoolIcon],
  ["Villas", House02Icon],
  ["City", City01Icon],
] as const;
const sorts = ["Recommended", "Lowest price", "Highest rating"];

export default function Explore() {
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All stays");
  const [sort, setSort] = useState(sorts[0]);
  const term = query.trim().toLowerCase();
  const results = stays.filter(
    (stay) =>
      (category === "All stays" || stay.category === category) &&
      [stay.city, stay.country, stay.name, stay.category].join(" ").toLowerCase().includes(term),
  );
  if (sort === "Lowest price") results.sort((a, b) => a.price - b.price);
  if (sort === "Highest rating") results.sort((a, b) => Number(b.rating) - Number(a.rating));

  const filters = (
    <View>
      {process.env.EXPO_OS === "web" && (
        <View className="mt-2 flex-row items-center gap-3 rounded-full bg-surface-secondary px-5">
          <HugeiconsIcon icon={Search01Icon} size={20} color={colors.text} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search destinations"
            placeholderTextColor={colors.text}
            className="h-12 flex-1 text-base text-foreground"
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => setSort(sorts[(sorts.indexOf(sort) + 1) % sorts.length])}
          >
            <Text className="font-medium text-accent">{sort}</Text>
          </Pressable>
        </View>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          gap: 22,
          flexGrow: 1,
          justifyContent: "space-between",
          paddingTop: 12,
          paddingBottom: 18,
        }}
      >
        {categories.map(([label, icon]) => {
          const selected = category === label;
          return (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setCategory(label)}
              className="min-w-12 items-center gap-1 pb-2"
              style={{
                borderBottomWidth: 2,
                borderColor: selected ? colors.primary : "transparent",
              }}
            >
              <HugeiconsIcon
                icon={icon}
                color={selected ? colors.primary : colors.text}
                size={25}
                strokeWidth={1.65}
              />
              <Text
                className={
                  selected
                    ? "text-xs font-semibold text-accent"
                    : "text-xs font-medium text-foreground"
                }
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <>
      <StayGrid
        data={results}
        header={filters}
        empty={
          <Empty
            title="No stays found"
            message="Try another destination or choose a different category."
          />
        }
      />
      {process.env.EXPO_OS !== "web" && (
        <>
          <Stack.SearchBar
            placeholder="Search destinations"
            placement="stacked"
            hideWhenScrolling={false}
            obscureBackground={false}
            onChangeText={(event) => setQuery(event.nativeEvent.text)}
            onCancelButtonPress={() => setQuery("")}
            onClose={() => setQuery("")}
          />
          <Stack.Screen
            options={{
              headerRight: () => (
                <MenuView
                  title="Sort stays"
                  actions={sorts.map((title) => ({ title, state: sort === title ? "on" : "off" }))}
                  onPressAction={({ nativeEvent }) => setSort(nativeEvent.event)}
                >
                  <View
                    accessible
                    accessibilityLabel="Sort stays"
                    accessibilityRole="button"
                    style={{
                      width: 44,
                      height: 44,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <HugeiconsIcon icon={Sorting01Icon} color={colors.text} size={22} />
                  </View>
                </MenuView>
              ),
            }}
          />
        </>
      )}
    </>
  );
}

export function Saved() {
  const { saved } = useTrips();
  return (
    <StayGrid
      data={saved}
      empty={
        <Empty
          title="Save your favorites"
          message="Tap the heart on a stay to find it here."
          action
        />
      }
    />
  );
}

export function Trips() {
  const { trips } = useTrips();
  return (
    <StayGrid
      data={trips.map((trip) => trip.stay)}
      planned
      empty={
        <Empty
          title="Plan a weekend away"
          message="Open a stay and choose a weekend to add it to your trips."
          action
          trips
        />
      }
    />
  );
}

function Empty({
  title,
  message,
  action,
  trips,
}: {
  title: string;
  message: string;
  action?: boolean;
  trips?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View className="items-center gap-3 px-6 py-16">
      <HugeiconsIcon
        icon={trips ? Luggage01Icon : action ? FavouriteIcon : Search01Icon}
        color={colors.primary}
        size={38}
      />
      <Text className="text-center text-xl font-semibold text-foreground">{title}</Text>
      <Text className="mb-3 text-center text-base text-muted">{message}</Text>
      {action && <Button onPress={() => router.navigate("/")}>Explore stays</Button>}
    </View>
  );
}

function StayGrid({
  data,
  header,
  planned,
  empty,
}: {
  data: Stay[];
  header?: ReactNode;
  planned?: boolean;
  empty: ReactNode;
}) {
  const { width, fontScale } = useWindowDimensions();
  const columns = Math.max(1, Math.min(5, Math.floor(width / Math.max(175, 155 * fontScale))));
  const { colors } = useTheme();
  const { saved, toggleSaved, trips } = useTrips();
  const [selected, setSelected] = useState<Stay | null>(null);

  return (
    <>
      <FlatList
        key={columns}
        numColumns={columns}
        data={data}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 18,
          paddingBottom: 28,
          paddingTop: header ? 0 : 12,
        }}
        columnWrapperStyle={columns > 1 ? { gap: 14 } : undefined}
        ListHeaderComponent={header ? <View>{header}</View> : undefined}
        ItemSeparatorComponent={() => <View style={{ height: 22 }} />}
        ListEmptyComponent={<View>{empty}</View>}
        keyExtractor={(stay) => stay.id}
        renderItem={({ item: stay }) => {
          const liked = saved.includes(stay);
          const dates = planned && trips.find((trip) => trip.stay === stay)?.dates;
          return (
            <View style={{ width: (width - 36 - (columns - 1) * 14) / columns }}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${stay.name} in ${stay.city}, ${dates ? dates + ", $" + stay.price * 2 + " for 2 nights" : "$" + stay.price + " per night"}, rated ${stay.rating}`}
                onPress={() => {
                  Keyboard.dismiss();
                  setSelected(stay);
                }}
                style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
              >
                <Image
                  source={stay.photo}
                  contentFit="cover"
                  contentPosition={stay.id === "ridge" ? "left" : "center"}
                  style={{ width: "100%", aspectRatio: 1, borderRadius: 18 }}
                />
                {fontScale <= 1.15 && Number(stay.rating) >= 4.97 && (
                  <View className="absolute left-2.5 top-3 rounded-full bg-white px-2 py-1">
                    <Text className="text-[10px] font-semibold text-black">Guest favorite</Text>
                  </View>
                )}
                <View className="mt-2 flex-row items-center gap-1">
                  <Text
                    numberOfLines={1}
                    className="flex-1 text-[16px] font-semibold text-foreground"
                  >
                    {stay.city}
                  </Text>
                  <HugeiconsIcon icon={StarIcon} size={13} color={colors.text} fill={colors.text} />
                  <Text className="text-[13px] text-foreground">{stay.rating}</Text>
                </View>
                <Text className="mt-0.5 text-sm text-muted" numberOfLines={1}>
                  {dates || stay.name}
                </Text>
                <Text className="mt-1 text-sm text-foreground">
                  <Text className="font-semibold">${dates ? stay.price * 2 : stay.price}</Text>
                  {dates ? " for 2 nights" : " per night"}
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${liked ? "Unsave" : "Save"} ${stay.name}`}
                accessibilityState={{ selected: liked }}
                onPress={() => {
                  toggleSaved(stay);
                  if (liked) haptics.info(`${stay.name} removed from Saved`);
                  else haptics.success(`${stay.name} saved`);
                }}
                className="absolute right-0.5 top-0.5 size-11 items-center justify-center"
              >
                <HugeiconsIcon
                  icon={FavouriteIcon}
                  color="white"
                  fill={liked ? "#ed2555" : "rgba(0,0,0,0.36)"}
                  strokeWidth={1.8}
                  size={25}
                />
              </Pressable>
            </View>
          );
        }}
      />
      {selected && <StayDetails stay={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
