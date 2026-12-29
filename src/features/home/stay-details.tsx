import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import FavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon";
import StarIcon from "@hugeicons/core-free-icons/StarIcon";
import Wifi01Icon from "@hugeicons/core-free-icons/Wifi01Icon";
import Key01Icon from "@hugeicons/core-free-icons/Key01Icon";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Image } from "expo-image";
import { useTheme } from "expo-router";
import { Button } from "heroui-native/button";
import { useState } from "react";
import { Modal, Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { haptics } from "@/lib/haptics";

import type { Stay } from "./stays";
import { useTrips } from "./trips";

function upcomingWeekends() {
  const friday = new Date();
  friday.setHours(12, 0, 0, 0);
  friday.setDate(friday.getDate() + ((5 - friday.getDay() + 7) % 7));
  const format = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  return Array.from({ length: 4 }, () => {
    const sunday = new Date(friday);
    sunday.setDate(friday.getDate() + 2);
    const dates =
      format.format(friday) +
      " – " +
      (friday.getMonth() === sunday.getMonth() ? sunday.getDate() : format.format(sunday));
    friday.setDate(friday.getDate() + 7);
    return dates;
  });
}

export function StayDetails({ stay, onClose }: { stay: Stay; onClose: () => void }) {
  const { colors } = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const { height, fontScale } = useWindowDimensions();
  const { saved, toggleSaved, trips, toggleTrip } = useTrips();
  const liked = saved.includes(stay);
  const trip = trips.find((item) => item.stay === stay);
  const [weekends] = useState(upcomingWeekends);
  const [dates, setDates] = useState(trip?.dates ?? weekends[0]);

  return (
    <Modal
      presentationStyle="fullScreen"
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          contentContainerStyle={{ paddingBottom: 32 }}
        >
          <Image
            source={stay.photo}
            contentPosition={stay.id === "ridge" ? "left" : "center"}
            style={{ width: "100%", height: Math.min(height * 0.41, 460) }}
          />
          <View className="w-full max-w-3xl self-center gap-5 px-5 pt-5">
            <View className="gap-1">
              <Text selectable className="text-3xl font-bold tracking-tight text-foreground">
                {stay.name}
              </Text>
              <Text selectable className="text-base text-foreground">
                {stay.city}, {stay.country}
              </Text>
              <Text className="text-base text-muted">
                {stay.guests} guests · {stay.beds} {stay.beds === 1 ? "bed" : "beds"} · Entire place
              </Text>
              <View className="mt-2 flex-row items-center gap-1">
                <HugeiconsIcon icon={StarIcon} color={colors.text} fill={colors.text} size={16} />
                <Text className="font-semibold text-foreground">
                  {stay.rating} · {stay.reviews} reviews
                </Text>
              </View>
            </View>
            <View className="gap-3 border-y border-separator py-5">
              <Text className="text-xl font-semibold text-foreground">Hosted by {stay.host}</Text>
              <Text selectable className="text-base leading-6 text-foreground">
                {stay.description}
              </Text>
              <View className="flex-row flex-wrap items-center gap-2">
                <HugeiconsIcon icon={Key01Icon} color={colors.text} size={20} />
                <Text className="mr-4 text-foreground">Self check-in</Text>
                <HugeiconsIcon icon={Wifi01Icon} color={colors.text} size={20} />
                <Text className="text-foreground">Free Wi-Fi</Text>
              </View>
            </View>
            <Text className="text-xl font-semibold text-foreground">
              {trip ? "Your weekend" : "Choose a weekend"}
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {(trip ? [trip.dates] : weekends).map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: option === dates }}
                  disabled={!!trip}
                  onPress={() => setDates(option)}
                  className="min-h-11 justify-center rounded-full border px-4"
                  style={{
                    borderColor: option === dates ? colors.text : colors.border,
                    backgroundColor: option === dates ? colors.text : colors.background,
                  }}
                >
                  <Text style={{ color: option === dates ? colors.background : colors.text }}>
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text className="text-sm text-muted">
              Sample prices in USD. No charge or reservation.
            </Text>
          </View>
        </ScrollView>
        <View
          pointerEvents="box-none"
          className={
            isWeb
              ? "absolute inset-x-4 flex-row justify-between stay-details-actions-web"
              : "absolute inset-x-4 flex-row justify-between"
          }
          style={isWeb ? undefined : { top: top + 8 }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close details"
            onPress={onClose}
            className="size-11 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={23} color="#222" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={liked ? "Unsave stay" : "Save stay"}
            accessibilityState={{ selected: liked }}
            onPress={() => {
              toggleSaved(stay);
              haptics.selection();
            }}
            className="size-11 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <HugeiconsIcon
              icon={FavouriteIcon}
              size={23}
              color={liked ? "#d91f50" : "#222"}
              fill={liked ? "#d91f50" : "none"}
            />
          </Pressable>
        </View>
        <View
          className={
            isWeb
              ? "items-center justify-between gap-3 border-t border-separator px-5 pt-3 stay-details-footer-web"
              : "items-center justify-between gap-3 border-t border-separator px-5 pt-3"
          }
          style={{
            flexDirection: fontScale > 1.2 ? "column" : "row",
            ...(isWeb ? {} : { paddingBottom: Math.max(bottom, 14) }),
          }}
        >
          <View>
            <Text className="text-base text-foreground">
              <Text className="font-bold">${stay.price * 2}</Text> for 2 nights
            </Text>
            <Text className="text-muted">{dates}</Text>
          </View>
          <Button
            size="lg"
            variant={trip ? "outline" : "primary"}
            onPress={() => {
              toggleTrip({ stay, dates });
              onClose();
              if (trip) haptics.info("Trip removed", stay.name);
              else haptics.success("Added to Trips", `${stay.name} · ${dates}`);
            }}
          >
            <Button.Label>{trip ? "Remove trip" : "Add to trips"}</Button.Label>
          </Button>
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
}
