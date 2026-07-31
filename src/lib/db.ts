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
    khataId: "khata_free_01",
    userId: "mock_user_free",
    ownerUid: "mock_user_free",
    name: "Jaipur Store Main Ledger",
    currency: "INR",
    type: "Personal & Store Dues",
    customerCount: 3,
    totalGot: 4200,
    totalGave: 18500,
    balance: 14300,
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    khataId: "khata_pro_01",
    userId: "mock_user_pro",
    ownerUid: "mock_user_pro",
    name: "Delhi Wholesale & Retail Ledger",
    currency: "INR",
    type: "Wholesale & Credit Accounts",
    customerCount: 5,
    totalGot: 34500,
    totalGave: 98000,
    balance: 63500,
    createdAt: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultContacts = [
  {
    customerId: "cust_1",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Amit Sharma",
    phone: "+91 98111 22334",
    address: "B-42, Tilak Nagar, Jaipur",
    totalGot: 1200,
    totalGave: 5500,
    balance: 4300,
    hasUnsettledUdhaar: true,
    lastTransactionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_2",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Priya Verma",
    phone: "+91 98222 33445",
    address: "C-12, Vaishali Nagar, Jaipur",
    totalGot: 3000,
    totalGave: 8000,
    balance: 5000,
    hasUnsettledUdhaar: true,
    lastTransactionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_3",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Sunil Electricals",
    phone: "+91 98333 44556",
    address: "Shop 4, Electronics Market, Jaipur",
    totalGot: 0,
    totalGave: 5000,
    balance: 5000,
    hasUnsettledUdhaar: true,
    lastTransactionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_4",
    khataId: "khata_pro_01",
    userId: "mock_user_pro",
    name: "Gupta Garments",
    phone: "+91 99100 20030",
    address: "Chandni Chowk Market, New Delhi",
    totalGot: 20000,
    totalGave: 45000,
    balance: 25000,
    hasUnsettledUdhaar: true,
    lastTransactionDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_5",
    khataId: "khata_pro_01",
    userId: "mock_user_pro",
    name: "Mehta Boutique",
    phone: "+91 99200 30040",
    address: "Lajpat Nagar 2, New Delhi",
    totalGot: 14500,
    totalGave: 53000,
    balance: 38500,
    hasUnsettledUdhaar: true,
    lastTransactionDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultTransactions = [
  {
    transactionId: "tx_101",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Amit Sharma",
    phone: "+91 98111 22334",
    amount: 3500,
    type: "gave",
    isCredit: false,
    note: "Grocery Items & Rice Bag lent on Udhar",
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMode: "Udhaar",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_102",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Amit Sharma",
    phone: "+91 98111 22334",
    amount: 1200,
    type: "got",
    isCredit: true,
    note: "UPI Payment Received via GooglePay",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMode: "UPI",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_103",
    khataId: "khata_free_01",
    userId: "mock_user_free",
    name: "Priya Verma",
    phone: "+91 98222 33445",
    amount: 8000,
    type: "gave",
    isCredit: false,
    note: "Monthly Store Ration items",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMode: "Udhaar",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_104",
    khataId: "khata_pro_01",
    userId: "mock_user_pro",
    name: "Gupta Garments",
    phone: "+91 99100 20030",
    amount: 45000,
    type: "gave",
    isCredit: false,
    note: "50 Denim Jackets Wholesale shipment",
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMode: "Udhaar",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_105",
    khataId: "khata_pro_01",
    userId: "mock_user_pro",
    name: "Gupta Garments",
    phone: "+91 99100 20030",
    amount: 20000,
    type: "got",
    isCredit: true,
    note: "Bank NEFT Settlement received",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMode: "Bank Transfer",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultNotifications = [
  {
    id: "notif_1",
    uid: "mock_user_free",
    title: "Welcome to Finvo!",
    message: "Your financial ledger workspace is ready. You can record daily customer cash transactions & send WhatsApp payment links.",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    type: "announcement",
    read: false
  },
  {
    id: "notif_2",
    uid: "mock_user_pro",
    title: "Pro Workspace Activated",
    message: "Your subscription tier is set to Pro. You have full edit access on Web, Windows Desktop, & Mobile apps.",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    type: "security",
    read: true
  }
];

const defaultAuditLogs = [
  {
    id: "log_1",
    uid: "mock_user_free",
    khataId: "khata_free_01",
    action: "LOGIN",
    details: { ip: "106.210.42.11", platform: "Web Dashboard" },
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "log_2",
    uid: "mock_user_pro",
    khataId: "khata_pro_01",
    action: "TRANSACTION_CREATE",
    details: { customer: "Gupta Garments", amount: 45000, mode: "Udhaar" },
    timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Initialize LocalStorage with seed data if missing
if (typeof window !== "undefined") {
  if (!localStorage.getItem("finvo_db_users")) {
    localStorage.setItem("finvo_db_users", JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem("finvo_db_khatas")) {
    localStorage.setItem("finvo_db_khatas", JSON.stringify(defaultKhatas));
  }
  if (!localStorage.getItem("finvo_db_contacts")) {
    localStorage.setItem("finvo_db_contacts", JSON.stringify(defaultContacts));
  }
  if (!localStorage.getItem("finvo_db_transactions")) {
    localStorage.setItem("finvo_db_transactions", JSON.stringify(defaultTransactions));
  }
  if (!localStorage.getItem("finvo_db_notifications")) {
    localStorage.setItem("finvo_db_notifications", JSON.stringify(defaultNotifications));
  }
  if (!localStorage.getItem("finvo_db_auditLogs")) {
    localStorage.setItem("finvo_db_auditLogs", JSON.stringify(defaultAuditLogs));
  }
}

// Extract base entity collection name
function getSimulatedCollectionName(path: string): string {
  const parts = path.split("/");
  if (parts.length === 1) return parts[0];
  return parts[parts.length - 1]; // e.g. users/{id}/khatas -> khatas
}

// Audit Logger
export async function createAuditLog(userId: string, khataId: string, action: string, details: any = {}) {
  const logItem = {
    id: "log_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
    uid: userId,
    khataId: khataId || "none",
    action,
    details,
    timestamp: new Date().toISOString()
  };

  if (isFirebaseConfigured && db) {
    try {
      await firestoreAddDoc(collection(db, "auditLogs"), logItem);
    } catch (e) {
      console.warn("Firestore audit log fallback to local storage:", e);
      const list = getSimulatedCollection("auditLogs");
      list.unshift(logItem);
      saveSimulatedCollection("auditLogs", list);
    }
  } else {
    const list = getSimulatedCollection("auditLogs");
    list.unshift(logItem);
    saveSimulatedCollection("auditLogs", list);
    notifySimulatedDBChange();
  }
}

// Notification Helper
export async function createNotification(userId: string, title: string, message: string, type: string = "announcement") {
  const notifItem = {
    id: "notif_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
    uid: userId,
    title,
    message,
    date: new Date().toISOString(),
    type,
    read: false
  };

  if (isFirebaseConfigured && db) {
    try {
      await firestoreAddDoc(collection(db, "notifications"), notifItem);
    } catch (e) {
      console.warn("Firestore notification fallback to local storage:", e);
      const list = getSimulatedCollection("notifications");
      list.unshift(notifItem);
      saveSimulatedCollection("notifications", list);
    }
  } else {
    const list = getSimulatedCollection("notifications");
    list.unshift(notifItem);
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
  const key = "finvo_db_" + name;
  const parts = path.split("/");
  if (parts.length > 1 && parts[0] === "users") {
    const userId = parts[1];
    const fullList = JSON.parse(localStorage.getItem(key) || "[]");
    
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

    const merged = [...filteredOut, ...data];
    localStorage.setItem(key, JSON.stringify(merged));
  } else {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

// Offline-Resilient Collection Fetch
export async function fetchCollection<T>(collectionName: string, filters?: { field: string; op: any; value: any }[]): Promise<T[]> {
  if (isFirebaseConfigured && db) {
    try {
      let q = query(collection(db, collectionName));
      if (filters) {
        filters.forEach(f => {
          q = query(q, where(f.field, f.op, f.value));
        });
      }
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map(doc => {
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
      if (typeof window !== "undefined") {
        saveSimulatedCollection(collectionName, list);
      }
      return list;
    } catch (e: any) {
      console.warn(`Firestore fetchCollection offline fallback for ${collectionName}:`, e?.message || e);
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

// Fetch document directly by ID with Offline Fallback
export async function fetchDocById<T>(collectionName: string, docId: string): Promise<T | null> {
  if (isFirebaseConfigured && db) {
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
    } catch (e: any) {
      console.warn(`Firestore fetchDocById offline fallback for ${collectionName}/${docId}:`, e?.message || e);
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

// Insert operation with Offline Fallback
export async function insertDoc(collectionName: string, docId: string, data: any): Promise<void> {
  // Always write to local storage first for offline-first instant UX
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
  } else {
    list.push(data);
  }
  saveSimulatedCollection(collectionName, list);

  if (collectionName.includes("/transactions")) {
    recalculateCustomerBalances(data.khataId);
  }
  notifySimulatedDBChange();

  if (isFirebaseConfigured && db) {
    try {
      await firestoreSetDoc(firestoreDoc(db, collectionName, docId), data);
    } catch (e) {
      console.warn(`Firestore insertDoc saved offline for ${collectionName}/${docId}:`, e);
    }
  }
}

// Edit operation with Offline Fallback
export async function updateDoc(collectionName: string, docId: string, data: any): Promise<void> {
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

    if (collectionName.includes("/transactions")) {
      recalculateCustomerBalances(list[idx].khataId);
    }
    notifySimulatedDBChange();
  }

  if (isFirebaseConfigured && db) {
    try {
      await firestoreUpdateDoc(firestoreDoc(db, collectionName, docId), data);
    } catch (e) {
      console.warn(`Firestore updateDoc saved offline for ${collectionName}/${docId}:`, e);
    }
  }
}

// Delete operation with Offline Fallback
export async function removeDoc(collectionName: string, docId: string, khataId?: string): Promise<void> {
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

  if (isFirebaseConfigured && db) {
    try {
      await firestoreDeleteDoc(firestoreDoc(db, collectionName, docId));
    } catch (e) {
      console.warn(`Firestore removeDoc processed offline for ${collectionName}/${docId}:`, e);
    }
  }
}

// Dynamic Recalculator to mimic Firebase client triggers
function recalculateCustomerBalances(khataId: string) {
  const txList = getSimulatedCollection(`transactions`).filter((t: any) => t.khataId === khataId);
  const contacts = getSimulatedCollection(`contacts`);

  const updatedContacts = contacts.map((c: any) => {
    if (c.khataId !== khataId) return c;

    const cTx = txList.filter((t: any) => t.name === c.name || t.phone === c.phone || t.customerId === c.id);
    let totalGot = 0;
    let totalGave = 0;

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
      balance: totalGave - totalGot,
      hasUnsettledUdhaar: (totalGave - totalGot) > 0
    };
  });

  saveSimulatedCollection(`contacts`, updatedContacts);
}

// Real-Time listener wrapping with Offline Fallback Callback
export function listenToCollection<T>(
  collectionName: string, 
  filters: { field: string; op: string; value: any }[], 
  callback: (data: T[]) => void
) {
  if (isFirebaseConfigured && db) {
    try {
      let q = query(collection(db, collectionName));
      filters.forEach(f => {
        q = query(q, where(f.field, f.op as any, f.value));
      });
      return onSnapshot(
        q,
        (snapshot) => {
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
          if (typeof window !== "undefined") {
            saveSimulatedCollection(collectionName, items);
          }
          callback(items);
        },
        (error) => {
          console.warn(`Firestore onSnapshot offline fallback for ${collectionName}:`, error?.message || error);
          let list = getSimulatedCollection(collectionName) as any[];
          list = list.filter((item: any) => {
            return filters.every(f => {
              if (f.op === "==") return item[f.field] === f.value;
              if (f.op === "!=") return item[f.field] !== f.value;
              return true;
            });
          });
          callback(list as T[]);
        }
      );
    } catch (err) {
      console.warn(`Error setting up Firestore listener for ${collectionName}:`, err);
      let list = getSimulatedCollection(collectionName) as any[];
      list = list.filter((item: any) => {
        return filters.every(f => {
          if (f.op === "==") return item[f.field] === f.value;
          if (f.op === "!=") return item[f.field] !== f.value;
          return true;
        });
      });
      callback(list as T[]);
      return () => {};
    }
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

    load();
    return subscribeToSimulatedDB(load);
  }
}
