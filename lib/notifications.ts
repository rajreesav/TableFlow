import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function setupNotifications() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return null;
  return null;
}

export async function scheduleBookingReminder(
  restaurantName: string,
  time: string
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `🍽️ Reminder: ${restaurantName}`,
      body: `Your table is booked for ${time}. See you soon!`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 3,
    },
  });
}

export async function sendPromoNotification(message: string) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🎉 Special Offer!',
      body: message,
    },
    trigger: null,
  });
}