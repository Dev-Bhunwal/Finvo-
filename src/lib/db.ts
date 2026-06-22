import { db, isFirebaseConfigured } from "./firebase";
import { 
  collection, 
  addDoc as firestoreAddDoc, 
  setDoc as firestoreSetDoc,
  doc as firestoreDoc, 
  updateDoc as firestoreUpdateDoc, 
  deleteDoc as firestoreDeleteDoc,
  getDocs, 
  getDoc as firestoreGetDoc,
  query, 
  where, 
  onSnapshot 
} from "firebase/firestore";

// Simulated Event Emitter for Real-Time Sync
type DBListener = () => void;
const dbListeners = new Set<DBListener>();

export function subscribeToSimulatedDB(listener: DBListener) {
  dbListeners.add(listener);
  return () => {
    dbListeners.delete(listener);
  };
}

export function notifySimulatedDBChange() {
  dbListeners.forEach(listener => listener());
}

// ----------------------------------------------------
// DEFAULT SEED DATA (SmartKhata Nested Schema)
// ----------------------------------------------------
const defaultUsers = [
  {
    uid: "mock_user_free",
    name: "Ramesh Sharma (Free)",
    email: "ramesh@finvo.com",
    phone: "+91 98765 43210",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    subscriptionPlan: "free",
    subscriptionStatus: "active",
    isPremium: false,
    currentTier: "Free Trial",
    profile: {
      businessName: "Sharma Kirana Store",
      ownerName: "Ramesh Sharma",
      phoneNumber: "+91 98765 43210",
      registrationDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      isPremium: false,
      currentTier: "Free Trial",
      address: "12, Main Bazar Road, Jaipur, Rajasthan",
      gstNumber: ""
    },
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    uid: "mock_user_pro",
    name: "Vikram Malhotra (Pro)",
    email: "vikram@finvo.com",
    phone: "+91 91234 56789",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    subscriptionPlan: "pro",
    subscriptionStatus: "active",
    isPremium: true,
    currentTier: "Premium",
    profile: {
      businessName: "VM Outfitters & Apparel",
      ownerName: "Vikram Malhotra",
      phoneNumber: "+91 91234 56789",
      registrationDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      isPremium: true,
      currentTier: "Premium",
      address: "Block G-4, Connaught Place, New Delhi",
      gstNumber: "07AAAAA1111A1Z1"
    },
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    uid: "mock_user_admin",
    name: "Finvo Admin",
    email: "admin@finvo.com",
    phone: "+91 99999 88888",
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    subscriptionPlan: "admin",
    subscriptionStatus: "active",
    isPremium: true,
    currentTier: "Premium",
    profile: {
      businessName: "Finvo Headquarters",
      ownerName: "Finvo Admin",
      phoneNumber: "+91 99999 88888",
      registrationDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      isPremium: true,
      currentTier: "Premium",
      address: "Admin Control Suite 1, CP, New Delhi",
      gstNumber: "07ADMIN1111A1Z1"
    },
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  }
];

const defaultKhatas = [
  {
    id: "khata_ramesh_1",
    khataId: "khata_ramesh_1",
    userId: "mock_user_free",
    name: "Sharma Kirana Store",
    description: "Daily retail khata",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "khata_vikram_1",
    khataId: "khata_vikram_1",
    userId: "mock_user_pro",
    name: "VM Outfitters Ledger",
    description: "Apparel store customer book",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultContacts = [
  {
    id: "khata_vikram_1__rahul_verma",
    customerId: "khata_vikram_1__rahul_verma",
    khataId: "khata_vikram_1",
    name: "Rahul Verma",
    phone: "+91 98888 77777",
    balance: 4500, // 4500 Pending
    totalGot: 8000,
    totalGave: 12500,
    hasUnsettledUdhaar: true,
    lastTransaction: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "khata_vikram_1__pooja_mehta",
    customerId: "khata_vikram_1__pooja_mehta",
    khataId: "khata_vikram_1",
    name: "Pooja Mehta",
    phone: "+91 97777 66666",
    balance: 0,
    totalGot: 4500,
    totalGave: 4500,
    hasUnsettledUdhaar: false,
    lastTransaction: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "khata_vikram_1__amit_patel",
    customerId: "khata_vikram_1__amit_patel",
    khataId: "khata_vikram_1",
    name: "Amit Patel",
    phone: "+91 96666 55555",
    balance: 8200, // 8200 Pending
    totalGot: 0,
    totalGave: 8200,
    hasUnsettledUdhaar: true,
    lastTransaction: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "khata_ramesh_1__sanjay_gupta",
    customerId: "khata_ramesh_1__sanjay_gupta",
    khataId: "khata_ramesh_1",
    name: "Sanjay Gupta",
    phone: "+91 95555 44444",
    balance: 2200,
    totalGot: 1200,
    totalGave: 3400,
    hasUnsettledUdhaar: true,
    lastTransaction: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAtClient: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultTransactions = [
  {
    id: "tx_1",
    transactionId: "tx_1",
    khataId: "khata_vikram_1",
    name: "Rahul Verma",
    amount: 12500,
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false, // Gave (Lent)
    phone: "+91 98888 77777",
    description: "Festive Lehenga Purchase",
    isCleared: false,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_2",
    transactionId: "tx_2",
    khataId: "khata_vikram_1",
    name: "Rahul Verma",
    amount: 8000,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: true, // Got (Received)
    phone: "+91 98888 77777",
    description: "Partial Payment via UPI",
    isCleared: false,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_3",
    transactionId: "tx_3",
    khataId: "khata_vikram_1",
    name: "Pooja Mehta",
    amount: 4500,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false,
    phone: "+91 97777 66666",
    description: "Cotton Suit Sets",
    isCleared: true,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_4",
    transactionId: "tx_4",
    khataId: "khata_vikram_1",
    name: "Pooja Mehta",
    amount: 4500,
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: true,
    phone: "+91 97777 66666",
    description: "Paid cash full settlement",
    isCleared: true,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_5",
    transactionId: "tx_5",
    khataId: "khata_vikram_1",
    name: "Amit Patel",
    amount: 8200,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false,
    phone: "+91 96666 55555",
    description: "Denim Jackets & Shirts",
    isCleared: false,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_6",
    transactionId: "tx_6",
    khataId: "khata_vikram_1",
    name: "Direct Shop Sales",
    amount: 32000,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: true,
    description: "Direct retail store sales cash",
    isCleared: true,
    isUdhaar: false,
    updatedAtClient: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_7",
    transactionId: "tx_7",
    khataId: "khata_vikram_1",
    name: "Fabric Supplier",
    amount: 15000,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false,
    description: "Fabric Material Sourcing",
    isCleared: true,
    isUdhaar: false,
    updatedAtClient: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_8",
    transactionId: "tx_8",
    khataId: "khata_vikram_1",
    name: "Electricity Board",
    amount: 4500,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false,
    description: "Monthly Electricity bill",
    isCleared: true,
    isUdhaar: false,
    updatedAtClient: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_9",
    transactionId: "tx_9",
    khataId: "khata_ramesh_1",
    name: "Sanjay Gupta",
    amount: 3400,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: false,
    phone: "+91 95555 44444",
    description: "Monthly Groceries",
    isCleared: false,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "tx_10",
    transactionId: "tx_10",
    khataId: "khata_ramesh_1",
    name: "Sanjay Gupta",
    amount: 1200,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isCredit: true,
    phone: "+91 95555 44444",
    description: "Paid at store counter",
    isCleared: false,
    isUdhaar: true,
    updatedAtClient: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultSettings = [
  {
    settingsId: "mock_user_free",
    businessId: "khata_ramesh_1",
    ownerUid: "mock_user_free",
    currency: "INR",
    language: "English",
    notificationPreferences: { whatsapp: true, email: true, sms: false }
  },
  {
    settingsId: "mock_user_pro",
    businessId: "khata_vikram_1",
    ownerUid: "mock_user_pro",
    currency: "INR",
    language: "English",
    notificationPreferences: { whatsapp: true, email: true, sms: true }
  }
];

const defaultNotifications = [
  {
    notificationId: "notif_1",
    uid: "mock_user_pro",
    title: "Udhar Reminder Sent",
    message: "Payment reminder sent to Rahul Verma (+91 98888 77777) for pending balance of ₹4,500.",
    type: "payment_reminder",
    read: false,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
  },
  {
    notificationId: "notif_2",
    uid: "mock_user_pro",
    title: "Pro Account Activated",
    message: "Thank you for upgrading! Your premium access expires in 12 months.",
    type: "security",
    read: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultAuditLogs = [
  {
    logId: "log_1",
    uid: "mock_user_pro",
    khataId: "khata_vikram_1",
    action: "LOGIN",
    metadata: { browser: "Chrome", os: "Windows 11" },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  }
];

const defaultAiInsights = [
  {
    insightId: "insight_1",
    khataId: "khata_vikram_1",
    ownerUid: "mock_user_pro",
    title: "High Pending Credits Warning",
    description: "Credit pending from customer Rahul Verma has remained outstanding for over 15 days.",
    type: "warning",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Helper to seed localStorage
function initializeLocalStorageDB() {
  if (typeof window === "undefined") return;

  const keyPrefix = "finvo_db_";
  const collections = {
    users: defaultUsers,
    khatas: defaultKhatas,
    contacts: defaultContacts,
    transactions: defaultTransactions,
    settings: defaultSettings,
    notifications: defaultNotifications,
    auditLogs: defaultAuditLogs,
    aiInsights: defaultAiInsights,
    payments: [],
    subscriptions: []
  };

  Object.entries(collections).forEach(([name, data]) => {
    if (!localStorage.getItem(keyPrefix + name)) {
      localStorage.setItem(keyPrefix + name, JSON.stringify(data));
    }
  });
}

// Initialize on import
initializeLocalStorageDB();

// ----------------------------------------------------
// DATABASE API INTERFACE
// ----------------------------------------------------

function getSimulatedCollectionName(path: string): string {
  if (path.includes("/transactions")) return "transactions";
  if (path.includes("/contacts")) return "contacts";
  if (path.includes("/khatas")) return "khatas";
  if (path.includes("/notifications")) return "notifications";
  if (path.includes("/auditLogs")) return "auditLogs";
  if (path.includes("/aiInsights")) return "aiInsights";
  if (path.includes("/settings")) return "settings";
  if (path.includes("/payments")) return "payments";
  if (path.includes("/subscriptions")) return "subscriptions";
  if (path.endsWith("users") || path.includes("/users/")) {
    const parts = path.split("/");
    if (parts.length === 2 && parts[0] === "users") return "users";
  }
  return path.split("/").pop() || path;
}

// Write an audit log
export async function createAuditLog(
  uid: string, 
  khataId: string, 
  action: string, 
  metadata: Record<string, any>
) {
  const newLog = {
    logId: "log_" + Math.random().toString(36).substring(2, 11),
    uid,
    khataId,
    action,
    metadata,
    timestamp: new Date().toISOString()
  };

  if (isFirebaseConfigured) {
    try {
      await firestoreSetDoc(firestoreDoc(db, `users/${uid}/auditLogs`, newLog.logId), newLog);
    } catch (e) {
      console.error("Firebase Audit Log failed:", e);
    }
  } else {
    const list = getSimulatedCollection("auditLogs");
    list.unshift(newLog);
    saveSimulatedCollection("auditLogs", list);
    notifySimulatedDBChange();
  }
}

// Write a notification
export async function createNotification(
  uid: string,
  title: string,
  message: string,
  type: string
) {
  const newNotif = {
    notificationId: "notif_" + Math.random().toString(36).substring(2, 11),
    uid,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString()
  };

  if (isFirebaseConfigured) {
    try {
      await firestoreSetDoc(firestoreDoc(db, `users/${uid}/notifications`, newNotif.notificationId), newNotif);
    } catch (e) {
      console.error("Firebase notification build failed:", e);
    }
  } else {
    const list = getSimulatedCollection("notifications");
    list.unshift(newNotif);
    saveSimulatedCollection("notifications", list);
    notifySimulatedDBChange();
  }
}

// Local Storage helpers
function getSimulatedCollection(path: string): any[] {
  if (typeof window === "undefined") return [];
  const name = getSimulatedCollectionName(path);
  const val = localStorage.getItem("finvo_db_" + name);
  let list = val ? JSON.parse(val) : [];

  // Parse filters inside path to emulate user / khata bounds
  const parts = path.split("/");
  if (parts.length > 1 && parts[0] === "users") {
    const userId = parts[1];
    if (name === "users") {
      list = list.filter((u: any) => u.uid === userId);
    } else if (name === "khatas") {
      list = list.filter((k: any) => k.userId === userId || k.ownerUid === userId);
    } else if (name === "contacts") {
      list = list.filter((c: any) => c.khataId?.startsWith(userId) || c.userId === userId);
    } else if (name === "notifications" || name === "auditLogs" || name === "payments" || name === "subscriptions") {
      list = list.filter((item: any) => item.uid === userId);
    } else if (name === "transactions") {
      // Path format: users/{userId}/khatas/{khataId}/transactions
      if (parts.length > 3) {
        const khataId = parts[3];
        list = list.filter((t: any) => t.khataId === khataId);
      }
    }
  }
  return list;
}

function saveSimulatedCollection(path: string, data: any[]) {
  if (typeof window === "undefined") return;
  const name = getSimulatedCollectionName(path);
  
  // Merge back with non-filtered items in LocalStorage if it was scoped
  const key = "finvo_db_" + name;
  const parts = path.split("/");
  if (parts.length > 1 && parts[0] === "users") {
    const userId = parts[1];
    const fullList = JSON.parse(localStorage.getItem(key) || "[]");
    
    // Filter out items belonging to this path scope from full list
    let filteredOut: any[] = [];
    if (name === "users") {
      filteredOut = fullList.filter((u: any) => u.uid !== userId);
    } else if (name === "khatas") {
      filteredOut = fullList.filter((k: any) => k.userId !== userId && k.ownerUid !== userId);
    } else if (name === "contacts") {
      filteredOut = fullList.filter((c: any) => !c.khataId?.startsWith(userId) && c.userId !== userId);
    } else if (name === "notifications" || name === "auditLogs" || name === "payments" || name === "subscriptions") {
      filteredOut = fullList.filter((item: any) => item.uid !== userId);
    } else if (name === "transactions") {
      if (parts.length > 3) {
        const khataId = parts[3];
        filteredOut = fullList.filter((t: any) => t.khataId !== khataId);
      } else {
        filteredOut = fullList;
      }
    }

    // Merge and save
    const merged = [...filteredOut, ...data];
    localStorage.setItem(key, JSON.stringify(merged));
  } else {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

// Live DB helper wrappers
export async function fetchCollection<T>(collectionName: string, filters?: { field: string; op: any; value: any }[]): Promise<T[]> {
  if (isFirebaseConfigured) {
    let q = query(collection(db, collectionName));
    if (filters) {
      filters.forEach(f => {
        q = query(q, where(f.field, f.op, f.value));
      });
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      const idKey = collectionName.endsWith("users") ? "uid" : 
                    collectionName.endsWith("settings") ? "settingsId" : 
                    collectionName.endsWith("contacts") ? "customerId" :
                    collectionName.endsWith("transactions") ? "transactionId" :
                    collectionName.endsWith("khatas") ? "khataId" :
                    "id";
      return {
        id: doc.id,
        [idKey]: data[idKey] || doc.id,
        ...data
      } as unknown as T;
    });
  } else {
    let list = getSimulatedCollection(collectionName) as T[];
    if (filters) {
      list = list.filter((item: any) => {
        return filters.every(f => {
          if (f.op === "==") return item[f.field] === f.value;
          if (f.op === "!=") return item[f.field] !== f.value;
          return true;
        });
      });
    }
    return list;
  }
}

// Fetch document directly by ID (to conform with strict Firestore Security Rules)
export async function fetchDocById<T>(collectionName: string, docId: string): Promise<T | null> {
  if (isFirebaseConfigured) {
    try {
      const docRef = firestoreDoc(db, collectionName, docId);
      const docSnap = await firestoreGetDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const idKey = collectionName.endsWith("users") ? "uid" : 
                      collectionName.endsWith("settings") ? "settingsId" : 
                      collectionName.endsWith("contacts") ? "customerId" :
                      collectionName.endsWith("transactions") ? "transactionId" :
                      collectionName.endsWith("khatas") ? "khataId" :
                      "id";
        return {
          id: docSnap.id,
          [idKey]: data[idKey] || docSnap.id,
          ...data
        } as unknown as T;
      }
      return null;
    } catch (e) {
      console.error(`Error fetching document by ID in ${collectionName}:`, e);
      return null;
    }
  } else {
    const list = getSimulatedCollection(collectionName);
    const idKey = collectionName.endsWith("users") ? "uid" : 
                  collectionName.endsWith("settings") ? "settingsId" : 
                  collectionName.endsWith("contacts") ? "customerId" :
                  collectionName.endsWith("transactions") ? "transactionId" :
                  collectionName.endsWith("khatas") ? "khataId" :
                  "id";
    const found = list.find((item: any) => item[idKey] === docId || item.id === docId);
    return found ? (found as T) : null;
  }
}

// Insert operation
export async function insertDoc(collectionName: string, docId: string, data: any): Promise<void> {
  if (isFirebaseConfigured) {
    await firestoreSetDoc(firestoreDoc(db, collectionName, docId), data);
  } else {
    const list = getSimulatedCollection(collectionName);
    const idKey = collectionName.endsWith("users") ? "uid" : 
                  collectionName.endsWith("settings") ? "settingsId" : 
                  collectionName.endsWith("contacts") ? "customerId" :
                  collectionName.endsWith("transactions") ? "transactionId" :
                  collectionName.endsWith("khatas") ? "khataId" :
                  "id";
    const idx = list.findIndex((item: any) => {
      return item.id === docId || item[idKey] === docId;
    });
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...data };
    } else {
      list.push(data);
    }
    saveSimulatedCollection(collectionName, list);

    // Recalculate customer credit/debit/balance if this is a transaction
    if (collectionName.includes("/transactions")) {
      recalculateCustomerBalances(data.khataId);
    }

    notifySimulatedDBChange();
  }
}

// Edit operation
export async function updateDoc(collectionName: string, docId: string, data: any): Promise<void> {
  if (isFirebaseConfigured) {
    await firestoreUpdateDoc(firestoreDoc(db, collectionName, docId), data);
  } else {
    const list = getSimulatedCollection(collectionName);
    const idKey = collectionName.endsWith("users") ? "uid" : 
                  collectionName.endsWith("settings") ? "settingsId" : 
                  collectionName.endsWith("contacts") ? "customerId" :
                  collectionName.endsWith("transactions") ? "transactionId" :
                  collectionName.endsWith("khatas") ? "khataId" :
                  "id";
                  
    const idx = list.findIndex((item: any) => item.id === docId || item[idKey] === docId);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...data };
      saveSimulatedCollection(collectionName, list);

      // Recalculate if transactions items updated
      if (collectionName.includes("/transactions")) {
        recalculateCustomerBalances(list[idx].khataId);
      }
      
      notifySimulatedDBChange();
    }
  }
}

// Delete operation
export async function removeDoc(collectionName: string, docId: string, khataId?: string): Promise<void> {
  if (isFirebaseConfigured) {
    await firestoreDeleteDoc(firestoreDoc(db, collectionName, docId));
  } else {
    const list = getSimulatedCollection(collectionName);
    const idKey = collectionName.endsWith("users") ? "uid" : 
                  collectionName.endsWith("settings") ? "settingsId" : 
                  collectionName.endsWith("contacts") ? "customerId" :
                  collectionName.endsWith("transactions") ? "transactionId" :
                  collectionName.endsWith("khatas") ? "khataId" :
                  "id";
    const filtered = list.filter((item: any) => item.id !== docId && item[idKey] !== docId);
    saveSimulatedCollection(collectionName, filtered);

    if (collectionName.includes("/transactions") && khataId) {
      recalculateCustomerBalances(khataId);
    }
    
    notifySimulatedDBChange();
  }
}

// Dynamic Recalculator to mimic Firebase client triggers
function recalculateCustomerBalances(khataId: string) {
  const txList = getSimulatedCollection(`transactions`).filter((t: any) => t.khataId === khataId);
  const contacts = getSimulatedCollection(`contacts`);

  const updatedContacts = contacts.map((c: any) => {
    if (c.khataId !== khataId) return c;

    // Filter tx linked to this specific customer
    const cTx = txList.filter((t: any) => t.name === c.name || t.phone === c.phone || t.customerId === c.id);
    let totalGot = 0;   // Received cash (isCredit == true)
    let totalGave = 0;  // Lent cash (isCredit == false)

    cTx.forEach((t: any) => {
      const amt = Number(t.amount || 0);
      if (t.isCredit) {
        totalGot += amt;
      } else {
        totalGave += amt;
      }
    });

    return {
      ...c,
      totalGot,
      totalGave,
      balance: totalGave - totalGot, // net outstanding
      hasUnsettledUdhaar: (totalGave - totalGot) > 0
    };
  });

  saveSimulatedCollection(`contacts`, updatedContacts);
}

// Real-Time listener wrapping
export function listenToCollection<T>(
  collectionName: string, 
  filters: { field: string; op: string; value: any }[], 
  callback: (data: T[]) => void
) {
  if (isFirebaseConfigured) {
    let q = query(collection(db, collectionName));
    filters.forEach(f => {
      q = query(q, where(f.field, f.op as any, f.value));
    });
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => {
        const data = doc.data();
        const idKey = collectionName.endsWith("users") ? "uid" : 
                      collectionName.endsWith("settings") ? "settingsId" : 
                      collectionName.endsWith("contacts") ? "customerId" :
                      collectionName.endsWith("transactions") ? "transactionId" :
                      collectionName.endsWith("khatas") ? "khataId" :
                      "id";
        return {
          id: doc.id,
          [idKey]: data[idKey] || doc.id,
          ...data
        } as unknown as T;
      });
      callback(items);
    });
  } else {
    const load = () => {
      let list = getSimulatedCollection(collectionName) as any[];
      list = list.filter((item: any) => {
        return filters.every(f => {
          if (f.op === "==") return item[f.field] === f.value;
          if (f.op === "!=") return item[f.field] !== f.value;
          return true;
        });
      });
      callback(list as T[]);
    };

    // Run once on connect
    load();

    // Listen to local changes
    return subscribeToSimulatedDB(load);
  }
}
