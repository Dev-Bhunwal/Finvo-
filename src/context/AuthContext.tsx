"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { isFirebaseConfigured, auth } from "@/lib/firebase";
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { 
  fetchCollection, 
  fetchDocById,
  insertDoc, 
  listenToCollection, 
  createAuditLog,
  createNotification 
} from "@/lib/db";

interface AuthContextType {
  user: any | null;
  business: any | null;
  loading: boolean;
  isSimulated: boolean;
  notifications: any[];
  unreadCount: number;
  changeUserSimulated: (role: "free" | "pro" | "admin") => void;
  signInWithGoogle: () => Promise<void>;
  signInWithPhoneMock: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
  markNotificationRead: (notifId: string) => Promise<void>;
  broadcastNotification: (title: string, message: string, type: string) => Promise<void>;
  refreshBusiness: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [business, setBusiness] = useState<any | null>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSimulated, setIsSimulated] = useState(!isFirebaseConfigured);

  // Unread count calculated reactively
  const unreadCount = notifications.filter(n => !n.read).length;

  // Initialize and listen to active auth session
  useEffect(() => {
    let unsubscribeNotif: (() => void) | null = null;

    if (isFirebaseConfigured && auth) {
      const unsubAuth = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
        try {
          if (fbUser) {
            // Fetch or Create user profile in Firestore directly by ID
            let userProfile = await fetchDocById<any>("users", fbUser.uid);

            if (!userProfile) {
              // Seed new profile
              userProfile = {
                uid: fbUser.uid,
                name: fbUser.displayName || "New Merchant",
                email: fbUser.email || "",
                phone: fbUser.phoneNumber || "",
                profileImage: fbUser.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
                subscriptionPlan: "free",
                subscriptionStatus: "active",
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
              };
              await insertDoc("users", fbUser.uid, userProfile);
              
              // Seed a default business for them
              const bizId = "biz_" + Math.random().toString(36).substring(2, 11);
              const defaultBiz = {
                businessId: bizId,
                ownerUid: fbUser.uid,
                businessName: "My Shop",
                businessType: "General Retail",
                address: "Not configured",
                createdAt: new Date().toISOString()
              };
              await insertDoc("businesses", bizId, defaultBiz);
              
              // Seed initial settings
              const settingsId = bizId;
              await insertDoc("settings", settingsId, {
                settingsId,
                businessId: bizId,
                ownerUid: fbUser.uid,
                currency: "INR",
                language: "English",
                notificationPreferences: { whatsapp: true, email: true, sms: false }
              });
            }

            setUser(userProfile);
            setIsSimulated(false);
            await loadBusinessForUser(fbUser.uid);
            
            // Setup real-time notifications for user
            unsubscribeNotif = listenToCollection<any>(
              "notifications",
              [{ field: "uid", op: "==", value: fbUser.uid }],
              (data) => {
                setNotifications(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
              }
            );

            await createAuditLog(fbUser.uid, userProfile.businessId || "unknown", "LOGIN", { method: "Google" });
          } else {
            // Clear
            setUser(null);
            setBusiness(null);
            setNotifications([]);
            setIsSimulated(true); // Fallback to simulation mode if signed out
            loadSimulatedUser("free");
          }
        } catch (error) {
          console.error("Auth state transition error:", error);
          alert("Firebase Access Error: Your Firestore database security rules may be blocking reads or writes. Details: " + (error as Error).message);
          
          // Fallback to simulation mode so dashboard remains interactive
          setUser(null);
          setBusiness(null);
          setNotifications([]);
          setIsSimulated(true);
          await loadSimulatedUser("free");
        } finally {
          setLoading(false);
        }
      });

      return () => {
        unsubAuth();
        if (unsubscribeNotif) unsubscribeNotif();
      };
    } else {
      // Local Storage simulation initialization
      loadSimulatedUser("free");
      setLoading(false);
    }
  }, []);

  // Set simulated user from local storage
  const loadSimulatedUser = async (plan: "free" | "pro" | "admin") => {
    const roleUid = plan === "free" ? "mock_user_free" : plan === "pro" ? "mock_user_pro" : "mock_user_admin";
    const profile = await fetchDocById<any>("users", roleUid);

    if (profile) {
      setUser(profile);
      await loadBusinessForUser(roleUid);

      // Listen to notification simulator
      listenToCollection<any>(
        "notifications",
        [{ field: "uid", op: "==", value: roleUid }],
        (data) => {
          setNotifications(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        }
      );
    }
  };

  const loadBusinessForUser = async (uid: string) => {
    console.log("[AuthContext] Loading business for UID:", uid);
    try {
      // 1. Try querying by ownerUid
      let bizList = await fetchCollection<any>("businesses", [{ field: "ownerUid", op: "==", value: uid }]);
      console.log("[AuthContext] Fetched businesses by ownerUid:", bizList);

      // 2. If empty, try querying by uid field
      if (!bizList || bizList.length === 0) {
        bizList = await fetchCollection<any>("businesses", [{ field: "uid", op: "==", value: uid }]);
        console.log("[AuthContext] Fetched businesses by uid:", bizList);
      }

      // 3. If still empty, try fetching directly by user ID as document ID
      if (!bizList || bizList.length === 0) {
        const directBiz = await fetchDocById<any>("businesses", uid);
        console.log("[AuthContext] Fetched business directly by doc ID:", directBiz);
        if (directBiz) {
          bizList = [directBiz];
        }
      }

      if (bizList && bizList.length > 0) {
        const biz = bizList[0];
        // Ensure businessId is populated
        if (!biz.businessId) {
          biz.businessId = biz.id || uid;
        }
        console.log("[AuthContext] Setting active business:", biz);
        setBusiness(biz);
      } else {
        console.log("[AuthContext] No business found for user:", uid);
        setBusiness(null);
      }
    } catch (error) {
      console.error("[AuthContext] Error loading business for user:", error);
      setBusiness(null);
    }
  };

  const refreshBusiness = async () => {
    if (user) {
      await loadBusinessForUser(user.uid);
    }
  };

  // Google Provider Authentication
  const signInWithGoogle = async () => {
    if (isFirebaseConfigured && auth) {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } else {
      // Simulation login defaults to Pro
      await loadSimulatedUser("pro");
      if (user) {
        await createAuditLog(user.uid, business?.businessId || "biz_vikram_apparel", "LOGIN", { method: "Google (Simulated)" });
      }
    }
  };

  // OTP Phone Sign in
  const signInWithPhoneMock = async (phone: string) => {
    // Simulated OTP authentication logic
    if (isFirebaseConfigured && auth) {
      alert("Real Phone Authentication requires recaptcha setup. Fallbacking to standard Login.");
    } else {
      // Simulates matching store owners or creating a default free account
      await loadSimulatedUser("free");
      alert(`OTP verification sent and approved successfully for ${phone}!`);
    }
  };

  // Toggle user permissions on-the-fly in sandbox
  const changeUserSimulated = async (role: "free" | "pro" | "admin") => {
    setLoading(true);
    await loadSimulatedUser(role);
    setLoading(false);
  };

  const logout = async () => {
    if (!isSimulated && isFirebaseConfigured && auth) {
      await firebaseSignOut(auth);
    } else {
      setUser(null);
      setBusiness(null);
      setNotifications([]);
      loadSimulatedUser("free");
    }
  };

  // Mark alerts as read
  const markNotificationRead = async (notifId: string) => {
    if (isSimulated) {
      const key = "finvo_db_notifications";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      const idx = list.findIndex((n: any) => n.notificationId === notifId);
      if (idx >= 0) {
        list[idx].read = true;
        localStorage.setItem(key, JSON.stringify(list));
        // Trigger listeners
        const CustomEvent = new Event("finvo_db_change");
        window.dispatchEvent(CustomEvent);
      }
    } else {
      // Real firebase update
      const { updateDoc: updateDBDoc } = await import("@/lib/db");
      await updateDBDoc("notifications", notifId, { read: true });
    }
  };

  // Broadcast Notification to all users
  const broadcastNotification = async (title: string, message: string, type: string) => {
    const allUsers = await fetchCollection<any>("users");
    for (const u of allUsers) {
      await createNotification(u.uid, title, message, type);
    }
    if (user && business) {
      await createAuditLog(user.uid, business.businessId, "SETTINGS_UPDATE", { broadcast: title });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        business,
        loading,
        isSimulated,
        notifications,
        unreadCount,
        changeUserSimulated,
        signInWithGoogle,
        signInWithPhoneMock,
        logout,
        markNotificationRead,
        broadcastNotification,
        refreshBusiness
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
