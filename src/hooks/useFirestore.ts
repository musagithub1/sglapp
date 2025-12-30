import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  QueryConstraint,
  DocumentData,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Generic hook for fetching a single document
export function useDocument<T>(collectionName: string, documentId: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!documentId) {
      setData(null);
      setLoading(false);
      return;
    }

    const docRef = doc(db, collectionName, documentId);
    
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setData({ id: snapshot.id, ...snapshot.data() } as T);
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionName, documentId]);

  return { data, loading, error };
}

// Generic hook for fetching a collection
export function useCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef, ...constraints);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(docs);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionName, JSON.stringify(constraints)]);

  return { data, loading, error };
}

// Hook for user's cards
export function useUserCards(userId: string | null) {
  return useCollection(
    'userCards',
    userId ? [where('userId', '==', userId), orderBy('obtainedAt', 'desc')] : []
  );
}

// Hook for albums
export function useAlbums(status?: 'active' | 'closed' | 'archived') {
  const constraints: QueryConstraint[] = [orderBy('createdAt', 'desc')];
  if (status) {
    constraints.unshift(where('status', '==', status));
  }
  return useCollection('albums', constraints);
}

// Hook for auctions
export function useAuctions(status: 'active' | 'ended' = 'active') {
  return useCollection('auctions', [
    where('status', '==', status),
    orderBy('endsAt', 'asc'),
  ]);
}

// Hook for user's auctions (bids)
export function useUserBids(userId: string | null) {
  return useCollection(
    'bids',
    userId ? [where('bidderId', '==', userId), orderBy('createdAt', 'desc')] : []
  );
}

// Hook for social feed posts
export function usePosts(limitCount: number = 20) {
  return useCollection('posts', [
    where('privacy', '==', 'everyone'),
    orderBy('createdAt', 'desc'),
    limit(limitCount),
  ]);
}

// Hook for notifications
export function useNotifications(userId: string | null) {
  return useCollection(
    'notifications',
    userId
      ? [where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(50)]
      : []
  );
}

// Hook for rankings
export function useRankings(limitCount: number = 50) {
  return useCollection('users', [
    orderBy('totalPoints', 'desc'),
    limit(limitCount),
  ]);
}

// Mutation hooks
export function useFirestoreMutation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const addDocument = useCallback(
    async (collectionName: string, data: DocumentData) => {
      setLoading(true);
      setError(null);
      try {
        const collectionRef = collection(db, collectionName);
        const docRef = await addDoc(collectionRef, {
          ...data,
          createdAt: Timestamp.now(),
        });
        setLoading(false);
        return docRef.id;
      } catch (err) {
        setError(err as Error);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  const updateDocument = useCallback(
    async (collectionName: string, documentId: string, data: DocumentData) => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, collectionName, documentId);
        await updateDoc(docRef, {
          ...data,
          updatedAt: Timestamp.now(),
        });
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  const deleteDocument = useCallback(
    async (collectionName: string, documentId: string) => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, collectionName, documentId);
        await deleteDoc(docRef);
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return {
    addDocument,
    updateDocument,
    deleteDocument,
    loading,
    error,
  };
}

// Hook for placing bids
export function usePlaceBid() {
  const { addDocument, updateDocument, loading, error } = useFirestoreMutation();

  const placeBid = useCallback(
    async (auctionId: string, bidderId: string, amount: number) => {
      // Add bid record
      await addDocument('bids', {
        auctionId,
        bidderId,
        amount,
      });

      // Update auction with new highest bid
      await updateDocument('auctions', auctionId, {
        currentBid: amount,
        highestBidderId: bidderId,
        bidCount: 1, // This should be incremented atomically in production
      });
    },
    [addDocument, updateDocument]
  );

  return { placeBid, loading, error };
}

// Hook for creating posts
export function useCreatePost() {
  const { addDocument, loading, error } = useFirestoreMutation();

  const createPost = useCallback(
    async (
      authorId: string,
      text: string,
      privacy: 'everyone' | 'friends' | 'only_me',
      imageURL?: string,
      externalLink?: string
    ) => {
      return addDocument('posts', {
        authorId,
        text,
        privacy,
        imageURL,
        externalLink,
        likesCount: 0,
        dislikesCount: 0,
        savesCount: 0,
        commentsCount: 0,
      });
    },
    [addDocument]
  );

  return { createPost, loading, error };
}

// Hook for redeeming card codes
export function useRedeemCode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const redeemCode = useCallback(
    async (userId: string, code: string) => {
      setLoading(true);
      setError(null);

      try {
        // In production, this would call a Cloud Function
        // that validates the code and adds the card
        
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Mock validation
        if (code.toUpperCase().startsWith('VALID')) {
          setLoading(false);
          return {
            success: true,
            card: {
              id: 'new-card',
              name: 'Redeemed Card',
              points: 100,
            },
          };
        } else if (code.toUpperCase() === 'USED') {
          throw new Error('This code has already been used');
        } else if (code.toUpperCase() === 'EXPIRED') {
          throw new Error('This code has expired');
        } else {
          throw new Error('Invalid code');
        }
      } catch (err) {
        setError(err as Error);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { redeemCode, loading, error };
}
