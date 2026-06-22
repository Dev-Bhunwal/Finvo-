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
// DEFAULT SEED DATA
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
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  }
];

const defaultBusinesses = [
  {
    businessId: "biz_ramesh_grocery",
    ownerUid: "mock_user_free",
    businessName: "Sharma Kirana Store",
    businessType: "Retail Grocery",
    address: "12, Main Bazar Road, Jaipur, Rajasthan",
    gstNumber: "",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    businessName: "VM Outfitters & Apparel",
    businessType: "Retail Clothing Store",
    address: "Block G-4, Connaught Place, New Delhi",
    gstNumber: "07AAAAA1111A1Z1",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultCustomers = [
  {
    customerId: "cust_1",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerName: "Rahul Verma",
    phone: "+91 98888 77777",
    email: "rahul.verma@example.com",
    address: "Flat 402, Skyline Residency, Delhi",
    totalCredit: 12500,
    totalDebit: 8000,
    balance: 4500, // 4500 Pending
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_2",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerName: "Pooja Mehta",
    phone: "+91 97777 66666",
    email: "pooja.mehta@example.com",
    address: "Sector 15, Gurugram",
    totalCredit: 4500,
    totalDebit: 4500,
    balance: 0,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_3",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerName: "Amit Patel",
    phone: "+91 96666 55555",
    email: "amit.patel@example.com",
    address: "Vasant Kunj, New Delhi",
    totalCredit: 8200,
    totalDebit: 0,
    balance: 8200, // 8200 Pending
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    customerId: "cust_4",
    businessId: "biz_ramesh_grocery",
    ownerUid: "mock_user_free",
    customerName: "Sanjay Gupta",
    phone: "+91 95555 44444",
    email: "sanjay@grocery.com",
    address: "Bazar Gali, Jaipur",
    totalCredit: 3400,
    totalDebit: 1200,
    balance: 2200,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultTransactions = [
  {
    transactionId: "tx_1",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "cust_1",
    type: "credit",
    amount: 12500,
    description: "Festive Lehenga Purchase",
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_2",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "cust_1",
    type: "debit",
    amount: 8000,
    description: "Partial Payment via UPI",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_3",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "cust_2",
    type: "credit",
    amount: 4500,
    description: "Cotton Suit Sets",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_4",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "cust_2",
    type: "debit",
    amount: 4500,
    description: "Paid cash full settlement",
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_5",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "cust_3",
    type: "credit",
    amount: 8200,
    description: "Denim Jackets & Shirts",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_6",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "",
    type: "income",
    amount: 32000,
    description: "Direct retail store sales cash",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_7",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "",
    type: "expense",
    amount: 15000,
    description: "Fabric Material Sourcing",
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_8",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    customerId: "",
    type: "expense",
    amount: 4500,
    description: "Monthly Electricity bill",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_9",
    businessId: "biz_ramesh_grocery",
    ownerUid: "mock_user_free",
    customerId: "cust_4",
    type: "credit",
    amount: 3400,
    description: "Monthly Groceries",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    transactionId: "tx_10",
    businessId: "biz_ramesh_grocery",
    ownerUid: "mock_user_free",
    customerId: "cust_4",
    type: "debit",
    amount: 1200,
    description: "Paid at store counter",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultSettings = [
  {
    settingsId: "biz_ramesh_grocery",
    businessId: "biz_ramesh_grocery",
    ownerUid: "mock_user_free",
    currency: "INR",
    language: "English",
    notificationPreferences: {
      whatsapp: true,
      email: true,
      sms: false
    }
  },
  {
    settingsId: "biz_vikram_apparel",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    currency: "INR",
    language: "English",
    notificationPreferences: {
      whatsapp: true,
      email: true,
      sms: true
    }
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
  },
  {
    notificationId: "notif_3",
    uid: "mock_user_free",
    title: "Upgrade to Pro",
    message: "Access premium capabilities like advanced reports PDF export, and writing logs by upgrading today.",
    type: "announcement",
    read: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultAuditLogs = [
  {
    logId: "log_1",
    uid: "mock_user_pro",
    businessId: "biz_vikram_apparel",
    action: "LOGIN",
    metadata: { browser: "Chrome", os: "Windows 11" },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    logId: "log_2",
    uid: "mock_user_pro",
    businessId: "biz_vikram_apparel",
    action: "CREATE_CUSTOMER",
    metadata: { customerName: "Amit Patel", phone: "+91 96666 55555" },
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    logId: "log_3",
    uid: "mock_user_pro",
    businessId: "biz_vikram_apparel",
    action: "SUBSCRIPTION_UPGRADE",
    metadata: { plan: "pro", gateway: "Razorpay", amount: 499 },
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const defaultAiInsights = [
  {
    insightId: "insight_1",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    title: "High Pending Credits Warning",
    description: "Credit pending from customer Rahul Verma has remained outstanding for over 15 days.",
    type: "warning",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    insightId: "insight_2",
    businessId: "biz_vikram_apparel",
    ownerUid: "mock_user_pro",
    title: "Profit Margins Increasing",
    description: "Net sales income has increased by 18% compared to last week due to higher retail transactions.",
    type: "success",
    createdAt: new Date().toISOString()
  }
];

// Helper to seed localStorage
function initializeLocalStorageDB() {
  if (typeof window === "undefined") return;

  const keyPrefix = "finvo_db_";
  const collections = {
    users: defaultUsers,
    businesses: defaultBusinesses,
    customers: defaultCustomers,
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

// Write an audit log
export async function createAuditLog(
  uid: string, 
  businessId: string, 
  action: string, 
  metadata: Record<string, any>
) {
  const newLog = {
    logId: "log_" + Math.random().toString(36).substring(2, 11),
    uid,
    businessId,
    action,
    metadata,
    timestamp: new Date().toISOString()
  };

  if (isFirebaseConfigured) {
    try {
      await firestoreSetDoc(firestoreDoc(db, "auditLogs", newLog.logId), newLog);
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
      await firestoreSetDoc(firestoreDoc(db, "notifications", newNotif.notificationId), newNotif);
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
function getSimulatedCollection(name: string): any[] {
  if (typeof window === "undefined") return [];
  const val = localStorage.getItem("finvo_db_" + name);
  return val ? JSON.parse(val) : [];
}

function saveSimulatedCollection(name: string, data: any[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("finvo_db_" + name, JSON.stringify(data));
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
      const idKey = collectionName === "users" ? "uid" : 
                    collectionName === "settings" ? "settingsId" : 
                    collectionName + "Id";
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
        const idKey = collectionName === "users" ? "uid" : 
                      collectionName === "settings" ? "settingsId" : 
                      collectionName + "Id";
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
    const idKey = collectionName === "users" ? "uid" : 
                  collectionName === "settings" ? "settingsId" : 
                  collectionName + "Id";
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
    // Overwrite or append
    const idx = list.findIndex((item: any) => {
      const idKey = collectionName === "users" ? "uid" : collectionName + "Id";
      return item[idKey] === docId || item.id === docId;
    });
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...data };
    } else {
      list.push(data);
    }
    saveSimulatedCollection(collectionName, list);

    // Recalculate customer credit/debit/balance if this is a transaction
    if (collectionName === "transactions") {
      recalculateCustomerBalances(data.businessId);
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
    const idKey = collectionName === "users" ? "uid" : 
                  collectionName === "settings" ? "settingsId" :
                  collectionName + "Id";
                  
    const idx = list.findIndex((item: any) => item[idKey] === docId);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...data };
      saveSimulatedCollection(collectionName, list);

      // Recalculate if custom items updated
      if (collectionName === "transactions") {
        recalculateCustomerBalances(list[idx].businessId);
      }
      
      notifySimulatedDBChange();
    }
  }
}

// Delete operation
export async function removeDoc(collectionName: string, docId: string, businessId?: string): Promise<void> {
  if (isFirebaseConfigured) {
    await firestoreDeleteDoc(firestoreDoc(db, collectionName, docId));
  } else {
    const list = getSimulatedCollection(collectionName);
    const idKey = collectionName === "users" ? "uid" : collectionName + "Id";
    const filtered = list.filter((item: any) => item[idKey] !== docId);
    saveSimulatedCollection(collectionName, filtered);

    if (collectionName === "transactions" && businessId) {
      recalculateCustomerBalances(businessId);
    }
    
    notifySimulatedDBChange();
  }
}

// Dynamic Recalculator to mimic Firebase client triggers
function recalculateCustomerBalances(businessId: string) {
  const txList = getSimulatedCollection("transactions").filter((t: any) => t.businessId === businessId);
  const custs = getSimulatedCollection("customers");

  const updatedCusts = custs.map((c: any) => {
    if (c.businessId !== businessId) return c;

    // Filter tx linked to this specific customer
    const cTx = txList.filter((t: any) => t.customerId === c.customerId);
    let totalCredit = 0;
    let totalDebit = 0;

    cTx.forEach((t: any) => {
      if (t.type === "credit") totalCredit += Number(t.amount);
      if (t.type === "debit") totalDebit += Number(t.amount);
    });

    return {
      ...c,
      totalCredit,
      totalDebit,
      balance: totalCredit - totalDebit
    };
  });

  saveSimulatedCollection("customers", updatedCusts);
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
        const idKey = collectionName === "users" ? "uid" : 
                      collectionName === "settings" ? "settingsId" : 
                      collectionName + "Id";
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
