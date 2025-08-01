"use client";

import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Shield,
  User,
  Palette,
  Database,
  HelpCircle,
  LogOut,
} from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const settingsSections = [
    {
      title: "Appearance",
      icon: Palette,
      items: [
        {
          label: "Dark Mode",
          type: "toggle",
          value: darkMode,
          onChange: setDarkMode,
          icon: darkMode ? Moon : Sun,
        },
        {
          label: "Font Size",
          type: "select",
          value: "Medium",
          options: ["Small", "Medium", "Large"],
        },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        {
          label: "Push Notifications",
          type: "toggle",
          value: notifications,
          onChange: setNotifications,
        },
        {
          label: "Email Reminders",
          type: "toggle",
          value: false,
          onChange: () => {},
        },
      ],
    },
    {
      title: "Data & Storage",
      icon: Database,
      items: [
        {
          label: "Auto Save",
          type: "toggle",
          value: autoSave,
          onChange: setAutoSave,
        },
        {
          label: "Backup Frequency",
          type: "select",
          value: "Daily",
          options: ["Never", "Daily", "Weekly", "Monthly"],
        },
        {
          label: "Storage Used",
          type: "info",
          value: "2.4 MB / 1 GB",
        },
      ],
    },
    {
      title: "Privacy & Security",
      icon: Shield,
      items: [
        {
          label: "Require PIN",
          type: "toggle",
          value: false,
          onChange: () => {},
        },
        {
          label: "Biometric Lock",
          type: "toggle",
          value: false,
          onChange: () => {},
        },
      ],
    },
    {
      title: "Account",
      icon: User,
      items: [
        {
          label: "Profile",
          type: "link",
          value: "Edit Profile",
        },
        {
          label: "Export Data",
          type: "link",
          value: "Download All Notes",
        },
        {
          label: "Delete Account",
          type: "link",
          value: "Permanently Delete",
          danger: true,
        },
      ],
    },
    {
      title: "Support",
      icon: HelpCircle,
      items: [
        {
          label: "Help & FAQ",
          type: "link",
          value: "View Help Center",
        },
        {
          label: "Contact Support",
          type: "link",
          value: "Get in Touch",
        },
        {
          label: "About",
          type: "info",
          value: "Notes App v1.0.0",
        },
      ],
    },
  ];

  const renderSettingItem = (item: any) => {
    switch (item.type) {
      case "toggle":
        return (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {item.icon && (
                <item.icon className="w-4 h-4 text-muted-foreground" />
              )}
              <span className="text-sm">{item.label}</span>
            </div>
            <button
              onClick={() => item.onChange(!item.value)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                item.value ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  item.value ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        );

      case "select":
        return (
          <div className="flex items-center justify-between">
            <span className="text-sm">{item.label}</span>
            <select className="text-sm bg-transparent border-none outline-none text-muted-foreground">
              {item.options.map((option: string) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );

      case "link":
        return (
          <div className="flex items-center justify-between">
            <span className={`text-sm ${item.danger ? "text-red-500" : ""}`}>
              {item.label}
            </span>
            <span
              className={`text-sm text-muted-foreground ${
                item.danger ? "text-red-400" : ""
              }`}
            >
              {item.value}
            </span>
          </div>
        );

      case "info":
        return (
          <div className="flex items-center justify-between">
            <span className="text-sm">{item.label}</span>
            <span className="text-sm text-muted-foreground">{item.value}</span>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center space-x-3">
          <Settings className="w-6 h-6" />
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
      </div>

      {/* Settings Content - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{ height: "calc(100vh - 12rem)" }}
      >
        <div className="p-4 space-y-6">
          {settingsSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <div className="flex items-center space-x-2">
                <section.icon className="w-5 h-5 text-muted-foreground" />
                <h2 className="text-lg font-semibold">{section.title}</h2>
              </div>

              <div className="bg-card border border-border rounded-lg divide-y divide-border">
                {section.items.map((item, index) => (
                  <div key={index} className="p-4">
                    {renderSettingItem(item)}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Logout Button */}
          <div className="pt-4">
            <button className="w-full flex items-center justify-center space-x-2 p-4 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors">
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
