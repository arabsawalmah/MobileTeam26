import React, { useEffect, useState } from "react";
import { StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SQLite from "expo-sqlite";

import TopBar from "../components/NotificationPage/TopBar";
import Header from "../components/NotificationPage/Header";
import NotificationCard, { NotificationType } from "../components/NotificationPage/NotificationCard";
import PromoCard from "../components/NotificationPage/PromoCard";
import BottomNav from "../components/NotificationPage/BottomNav";

const db = SQLite.openDatabaseSync("notifications.db");

const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  useEffect(() => {
    initDB();
    fetchNotifications();
  }, []);

  const initDB = () => {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        message TEXT,
        type TEXT,
        time TEXT
      );
    `);

    db.execSync(`
      INSERT INTO notifications (title, message, type, time)
      VALUES 
      ('عرض جديد', 'لديك عرض جديد من السائق أحمد', 'offer', 'الآن'),
      ('طلب قيد التنفيذ', 'السائق في الطريق', 'active', 'الآن'),
      ('عرض خاص', 'خصم 15% على طلبك القادم', 'promo', 'منذ ساعتين')
    `);
  };

  const fetchNotifications = () => {
    const result = db.getAllSync("SELECT * FROM notifications");
    setNotifications(result as NotificationType[]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopBar />

      <ScrollView contentContainerStyle={styles.content}>
        <Header />

        {notifications.map((item) => (
          <NotificationCard key={item.id} item={item} />
        ))}

        <PromoCard />
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 16,
    gap: 15,
  },
});