import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  query,
  where,
  getDocs
} from "firebase/firestore";
import { db } from "./firebase";
import { PortfolioData } from "@/types/portfolio";

const PORTFOLIOS_COLLECTION = "portfolios";

// Save or update a portfolio
export const savePortfolio = async (userId: string, portfolioData: PortfolioData) => {
  try {
    const portfolioRef = doc(db, PORTFOLIOS_COLLECTION, userId);
    await setDoc(portfolioRef, {
      ...portfolioData,
      userId,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    return { success: true };
  } catch (error) {
    console.error("Error saving portfolio:", error);
    return { success: false, error };
  }
};

// Get portfolio by user ID
export const getPortfolioByUserId = async (userId: string): Promise<PortfolioData | null> => {
  try {
    const portfolioRef = doc(db, PORTFOLIOS_COLLECTION, userId);
    const portfolioSnap = await getDoc(portfolioRef);
    
    if (portfolioSnap.exists()) {
      return portfolioSnap.data() as PortfolioData;
    }
    return null;
  } catch (error) {
    console.error("Error getting portfolio:", error);
    return null;
  }
};

// Get portfolio by subdomain (for public viewing)
export const getPortfolioBySubdomain = async (subdomain: string): Promise<PortfolioData | null> => {
  try {
    const q = query(
      collection(db, PORTFOLIOS_COLLECTION),
      where("subdomain", "==", subdomain),
      where("published", "==", true)
    );
    
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data() as PortfolioData;
    }
    return null;
  } catch (error) {
    console.error("Error getting portfolio by subdomain:", error);
    return null;
  }
};

// Check if subdomain is available
export const isSubdomainAvailable = async (subdomain: string, currentUserId?: string): Promise<boolean> => {
  try {
    const q = query(
      collection(db, PORTFOLIOS_COLLECTION),
      where("subdomain", "==", subdomain)
    );
    
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return true;
    }
    
    // If the subdomain belongs to the current user, it's still "available" to them
    if (currentUserId) {
      const existingDoc = querySnapshot.docs[0];
      return existingDoc.id === currentUserId;
    }
    
    return false;
  } catch (error) {
    console.error("Error checking subdomain:", error);
    return false;
  }
};

// Update publish status
export const updatePublishStatus = async (userId: string, published: boolean) => {
  try {
    const portfolioRef = doc(db, PORTFOLIOS_COLLECTION, userId);
    await updateDoc(portfolioRef, {
      published,
      updatedAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating publish status:", error);
    return { success: false, error };
  }
};
