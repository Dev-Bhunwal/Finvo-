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
  khatas: any[];
  activeKhata: any | null;
  changeActiveKhata: (khata: any) => void;
  refreshKhatas: () => Promise<void>;
  createKhata: (name: string, desc?: string) => Promise<void>;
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
  const [khatas, setKhatas] = useState<any[]>([]);
  const [activeKhata, setActiveKhataState] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSimulated, setIsSimulated] = useState(!isFirebaseConfigured);

  // Unread count calculated reactively
  const unreadCount = notifications.filter(n => !n.read).length;

  const changeActiveKhata = (khata: any) => {
    console.log("[AuthContext] Changing active khata:", khata);
    setActiveKhataState(khata);
    if (typeof window !== "undefined") {
      localStorage.setItem(`finvo_active_khata_id_${user?.uid}`, khata.id);
    }
  };

  const loadKhatasForUser = async (userId: string, defaultName?: string) => {
    console.log("[AuthContext] Loading Khatas for userId:", userId);
    try {
      const path = `users/${userId}/khatas`;
      const list = await fetchCollection<any>(path);
      console.log("[AuthContext] Fetched Khatas list:", list);
      
      setKhatas(list);

      if (list.length > 0) {
        let savedKhataId = null;
        if (typeof window !== "undefined") {
          savedKhataId = localStorage.getItem(`finvo_active_khata_id_${userId}`);
        }
        const savedKhata = list.find((k: any) => k.id === savedKhataId || k.khataId === savedKhataId);
        setActiveKhataState(savedKhata || list[0]);
      } else {
        // Seed default Khata
        const defaultKhataId = "khata_" + Math.random().toString(36).substring(2, 11);
        const defaultKhata = {
          id: defaultKhataId,
          khataId: defaultKhataId,
          userId: userId,
          name: defaultName || "General Store",
          description: "Primary Ledger Book",
          createdAt: new Date().toISOString(),
          updatedAtClient: new Date().toISOString()
        };
        await insertDoc(`users/${userId}/khatas`, defaultKhataId, defaultKhata);
        console.log("[AuthContext] Seeded default Khata:", defaultKhata);
        setKhatas([defaultKhata]);
        setActiveKhataState(defaultKhata);
      }
    } catch (e) {
      console.error("[AuthContext] Error loading Khatas:", e);
    }
  };

  const refreshKhatas = async () => {
    if (user) {
      await loadKhatasForUser(user.uid, user.profile?.businessName);
    }
  };

  const createKhata = async (name: string, desc?: string) => {
    if (!user) return;
    const khataId = "khata_" + Math.random().toString(36).substring(2, 11);
    const newKhata = {
      id: khataId,
      khataId,
      userId: user.uid,
      name,
      description: desc || "Ledger Book",
      createdAt: new Date().toISOString(),
      updatedAtClient: new Date().toISOString()
    };
    await insertDoc(`users/${user.uid}/khatas`, khataId, newKhata);
    await createAuditLog(user.uid, khataId, "CREATE_KHATA", { name });
    await refreshKhatas();
  };

  // Initialize and listen to active auth session
  useEffect(() => {
    let unsubscribeNotif: (() => void) | null = null;

    if (isFirebaseConfigured && auth) {
      const unsubAuth = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
        setLoading(true);
        try {
          if (fbUser) {
            console.log("[AuthContext] Firebase logged in:", fbUser.uid);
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
                isPremium: false,
                currentTier: "Free Trial",
                profile: {
                  businessName: "DarkMatter",
                  ownerName: fbUser.displayName || "Admin",
                  phoneNumber: fbUser.phoneNumber || "+91 00000 00000",
                  registrationDate: new Date().toISOString(),
                  isPremium: false,
                  currentTier: "Free Trial"
                },
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
              };
              await insertDoc("users", fbUser.uid, userProfile);
            }

            // Sync user profile fields
            const profile = userProfile.profile || {};
            const plan = userProfile.subscriptionPlan || (profile.isPremium ? "pro" : "free");
            
            setUser({
              ...userProfile,
              subscriptionPlan: plan
            });
            setIsSimulated(false);

            // Construct business object dynamically
            const bizObj = {
              businessId: fbUser.uid,
              businessName: profile.businessName || userProfile.businessName || "DarkMatter",
              businessType: profile.currentTier || "Free Trial",
              address: profile.address || "Not configured",
              gstNumber: profile.gstNumber || "",
              ownerName: profile.ownerName || "Admin",
              phoneNumber: profile.phoneNumber || ""
            };
            setBusiness(bizObj);

            // Load user's khatas
            await loadKhatasForUser(fbUser.uid, bizObj.businessName);

            // Setup real-time notifications scoped to users/{userId}/notifications
            unsubscribeNotif = listenToCollection<any>(
              `users/${fbUser.uid}/notifications`,
              [],
              (data) => {
                setNotifications(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
              }
            );

            await createAuditLog(fbUser.uid, "none", "LOGIN", { method: "Google" });
          } else {
            // Signed out
            setUser(null);
            setBusiness(null);
            setKhatas([]);
            setActiveKhataState(null);
            setNotifications([]);
            if (isFirebaseConfigured) {
              setIsSimulated(false);
            } else {
              setIsSimulated(true);
              await loadSimulatedUser("free");
            }
          }
        } catch (error) {
          console.error("[AuthContext] Auth transition error:", error);
          alert("Firebase Access Error: " + (error as Error).message);
          
          setUser(null);
          setBusiness(null);
          setKhatas([]);
          setActiveKhataState(null);
          setNotifications([]);
          if (isFirebaseConfigured) {
            setIsSimulated(false);
          } else {
            setIsSimulated(true);
            await loadSimulatedUser("free");
          }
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
      loadSimulatedUser("free").then(() => setLoading(false));
    }
  }, []);

  // Set simulated user from local storage
  const loadSimulatedUser = async (plan: "free" | "pro" | "admin") => {
    const roleUid = plan === "free" ? "mock_user_free" : plan === "pro" ? "mock_user_pro" : "mock_user_admin";
    const userProfile = await fetchDocById<any>("users", roleUid);

    if (userProfile) {
      setUser(userProfile);
      
      const profile = userProfile.profile || {};
      const bizObj = {
        businessId: roleUid,
        businessName: profile.businessName || "DarkMatter",
        businessType: profile.currentTier || "Free Trial",
        address: profile.address || "Not configured",
        gstNumber: profile.gstNumber || "",
        ownerName: profile.ownerName || "Admin",
        phoneNumber: profile.phoneNumber || ""
      };
      setBusiness(bizObj);

      await loadKhatasForUser(roleUid, bizObj.businessName);

      // Listen to simulated notifications scoped to users/{userId}/notifications
      listenToCollection<any>(
        `users/${roleUid}/notifications`,
        [],
        (data) => {
          setNotifications(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        }
      );
    }
  };

  const refreshBusiness = async () => {
    if (user) {
      const userProfile = await fetchDocById<any>("users", user.uid);
      if (userProfile) {
        setUser(userProfile);
        const profile = userProfile.profile || {};
        const bizObj = {
          businessId: userProfile.uid,
          businessName: profile.businessName || userProfile.businessName || "DarkMatter",
          businessType: profile.currentTier || "Free Trial",
          address: profile.address || "Not configured",
          gstNumber: profile.gstNumber || "",
          ownerName: profile.ownerName || "Admin",
          phoneNumber: profile.phoneNumber || ""
        };
        setBusiness(bizObj);
        await loadKhatasForUser(userProfile.uid, profile.businessName);
      }
    }
  };

  // Google Provider Authentication
  const signInWithGoogle = async () => {
    if (isFirebaseConfigured && auth) {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } else {
      await loadSimulatedUser("pro");
      if (user) {
        await createAuditLog(user.uid, "none", "LOGIN", { method: "Google (Simulated)" });
      }
    }
  };

  // OTP Phone Sign in
  const signInWithPhoneMock = async (phone: string) => {
    if (isFirebaseConfigured && auth) {
      alert("Real Phone Authentication requires recaptcha setup. Fallbacking to standard Login.");
    } else {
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
      setKhatas([]);
      setActiveKhataState(null);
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
        const CustomEvent = new Event("finvo_db_change");
        window.dispatchEvent(CustomEvent);
      }
    } else {
      const { updateDoc: updateDBDoc } = await import("@/lib/db");
      await updateDBDoc(`users/${user.uid}/notifications`, notifId, { read: true });
    }
  };

  // Broadcast Notification to all users
  const broadcastNotification = async (title: string, message: string, type: string) => {
    const allUsers = await fetchCollection<any>("users");
    for (const u of allUsers) {
      await createNotification(u.uid, title, message, type);
    }
    if (user && activeKhata) {
      await createAuditLog(user.uid, activeKhata.id, "SETTINGS_UPDATE", { broadcast: title });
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
        khatas,
        activeKhata,
        changeActiveKhata,
        refreshKhatas,
        createKhata,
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
