import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  limit,
  serverTimestamp,
  increment,
  getDocs
} from 'firebase/firestore';
import { nanoid } from 'nanoid';
import { db } from '../services/firebase';

const ItineraryContext = createContext();

export function useItinerary() {
  return useContext(ItineraryContext);
}

export function ItineraryProvider({ children }) {
  const [itineraries, setItineraries] = useState([]);
  const [currentItinerary, setCurrentItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to itineraries collection
  useEffect(() => {
    const q = query(
      collection(db, 'itineraries'),
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const itineraryData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firestore timestamp to Date
        date: doc.data().date?.toDate?.() || new Date(doc.data().date)
      }));
      setItineraries(itineraryData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching itineraries:', error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Generate unique shareId
  const generateShareId = useCallback(async () => {
    let shareId;
    let exists = true;

    // Ensure uniqueness (collision is extremely unlikely with 12 chars)
    while (exists) {
      shareId = nanoid(12);
      const q = query(
        collection(db, 'itineraries'),
        where('shareId', '==', shareId),
        limit(1)
      );
      const snapshot = await getDocs(q);
      exists = !snapshot.empty;
    }

    return shareId;
  }, []);

  // Create new itinerary with shareId
  const createItinerary = useCallback(async (itineraryData) => {
    const shareId = await generateShareId();

    const newItinerary = {
      ...itineraryData,
      shareId,
      status: 'upcoming',
      activities: itineraryData.activities || [],
      travelSegments: itineraryData.travelSegments || [],
      keyLocations: itineraryData.keyLocations || [],
      budget: itineraryData.budget || { estimated: { total: 0, breakdown: '' }, actual: { total: null, breakdown: null } },
      viewCount: 0,
      editCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, 'itineraries'), newItinerary);

    // Save to localStorage for "My Dates" feature
    const myDates = JSON.parse(localStorage.getItem('myDates') || '[]');
    myDates.unshift({
      shareId,
      title: itineraryData.title,
      createdAt: Date.now()
    });
    localStorage.setItem('myDates', JSON.stringify(myDates.slice(0, 10))); // Keep last 10

    return { id: docRef.id, shareId };
  }, [generateShareId]);

  // Update itinerary
  const updateItinerary = useCallback(async (id, updates) => {
    await updateDoc(doc(db, 'itineraries', id), {
      ...updates,
      updatedAt: serverTimestamp(),
      editCount: increment(1)
    });
  }, []);

  // Load itinerary by shareId (for shareable links)
  const loadItineraryByShareId = useCallback((shareId, onSuccess, onError) => {
    const q = query(
      collection(db, 'itineraries'),
      where('shareId', '==', shareId),
      limit(1)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        setCurrentItinerary(null);
        if (onError) onError(new Error('Itinerary not found'));
        return;
      }

      const docData = snapshot.docs[0];
      const itineraryData = {
        id: docData.id,
        ...docData.data(),
        date: docData.data().date?.toDate?.() || new Date(docData.data().date)
      };

      setCurrentItinerary(itineraryData);

      // Save to localStorage for "My Dates" feature (viewing)
      const myDates = JSON.parse(localStorage.getItem('myDates') || '[]');
      const existing = myDates.findIndex(d => d.shareId === shareId);

      if (existing >= 0) {
        myDates[existing].viewedAt = Date.now();
        myDates[existing].title = itineraryData.title;
      } else {
        myDates.unshift({
          shareId,
          title: itineraryData.title,
          viewedAt: Date.now()
        });
      }
      localStorage.setItem('myDates', JSON.stringify(myDates.slice(0, 10))); // Keep last 10

      if (onSuccess) onSuccess(itineraryData);
    }, (error) => {
      console.error('Error loading itinerary:', error);
      setCurrentItinerary(null);
      if (onError) onError(error);
    });

    return unsubscribe;
  }, []);

  // Increment view count when itinerary is viewed
  const incrementViewCount = useCallback(async (docId) => {
    try {
      await updateDoc(doc(db, 'itineraries', docId), {
        viewCount: increment(1),
        lastViewedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  }, []);

  // Delete itinerary
  const deleteItinerary = useCallback(async (id) => {
    await deleteDoc(doc(db, 'itineraries', id));
  }, []);

  // Add activity to itinerary
  const addActivity = useCallback(async (itineraryId, activity) => {
    const itinerary = itineraries.find(i => i.id === itineraryId);
    if (!itinerary) return;

    const newActivity = {
      id: crypto.randomUUID(),
      ...activity,
      completed: false,
      order: itinerary.activities.length
    };

    await updateDoc(doc(db, 'itineraries', itineraryId), {
      activities: [...itinerary.activities, newActivity],
      updatedAt: serverTimestamp()
    });
  }, [itineraries]);

  // Update activity
  const updateActivity = useCallback(async (itineraryId, activityId, updates) => {
    const itinerary = itineraries.find(i => i.id === itineraryId);
    if (!itinerary) return;

    const updatedActivities = itinerary.activities.map(a =>
      a.id === activityId ? { ...a, ...updates } : a
    );

    await updateDoc(doc(db, 'itineraries', itineraryId), {
      activities: updatedActivities,
      updatedAt: serverTimestamp()
    });
  }, [itineraries]);

  // Delete activity
  const deleteActivity = useCallback(async (itineraryId, activityId) => {
    const itinerary = itineraries.find(i => i.id === itineraryId);
    if (!itinerary) return;

    const updatedActivities = itinerary.activities
      .filter(a => a.id !== activityId)
      .map((a, index) => ({ ...a, order: index }));

    await updateDoc(doc(db, 'itineraries', itineraryId), {
      activities: updatedActivities,
      updatedAt: serverTimestamp()
    });
  }, [itineraries]);

  // Reorder activities
  const reorderActivities = useCallback(async (itineraryId, newOrder) => {
    const itinerary = itineraries.find(i => i.id === itineraryId);
    if (!itinerary) return;

    const reorderedActivities = newOrder.map((id, index) => {
      const activity = itinerary.activities.find(a => a.id === id);
      return { ...activity, order: index };
    });

    await updateDoc(doc(db, 'itineraries', itineraryId), {
      activities: reorderedActivities,
      updatedAt: serverTimestamp()
    });
  }, [itineraries]);

  // Mark itinerary as completed
  const markAsCompleted = useCallback(async (id) => {
    await updateDoc(doc(db, 'itineraries', id), {
      status: 'completed',
      updatedAt: serverTimestamp()
    });
  }, []);

  // Get upcoming itineraries
  const getUpcoming = useCallback(() => {
    return itineraries.filter(i => i.status === 'upcoming');
  }, [itineraries]);

  // Get completed itineraries
  const getCompleted = useCallback(() => {
    return itineraries.filter(i => i.status === 'completed');
  }, [itineraries]);

  // Get next upcoming date
  const getNextDate = useCallback(() => {
    const upcoming = getUpcoming()
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    return upcoming[0] || null;
  }, [getUpcoming]);

  // Get itinerary by ID
  const getItineraryById = useCallback((id) => {
    return itineraries.find(i => i.id === id);
  }, [itineraries]);

  const value = {
    itineraries,
    currentItinerary,
    loading,
    createItinerary,
    updateItinerary,
    deleteItinerary,
    loadItineraryByShareId,
    incrementViewCount,
    addActivity,
    updateActivity,
    deleteActivity,
    reorderActivities,
    markAsCompleted,
    getUpcoming,
    getCompleted,
    getNextDate,
    getItineraryById
  };

  return (
    <ItineraryContext.Provider value={value}>
      {children}
    </ItineraryContext.Provider>
  );
}
