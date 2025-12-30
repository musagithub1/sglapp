import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Card, Album, Notification, Banner } from '@/types';

interface AppState {
  // Language
  language: 'en' | 'es';
  setLanguage: (lang: 'en' | 'es') => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;

  // Cards cache
  cards: Record<string, Card>;
  setCards: (cards: Card[]) => void;
  addCard: (card: Card) => void;

  // Albums cache
  albums: Record<string, Album>;
  setAlbums: (albums: Album[]) => void;
  addAlbum: (album: Album) => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;

  // Banners
  banners: Banner[];
  setBanners: (banners: Banner[]) => void;

  // UI State
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Modal State
  activeModal: string | null;
  modalData: unknown;
  openModal: (modalId: string, data?: unknown) => void;
  closeModal: () => void;

  // Loading states
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Language
      language: 'en',
      setLanguage: (language) => set({ language }),

      // Theme
      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      // Cards cache
      cards: {},
      setCards: (cards) =>
        set({
          cards: cards.reduce((acc, card) => ({ ...acc, [card.id]: card }), {}),
        }),
      addCard: (card) =>
        set((state) => ({ cards: { ...state.cards, [card.id]: card } })),

      // Albums cache
      albums: {},
      setAlbums: (albums) =>
        set({
          albums: albums.reduce((acc, album) => ({ ...acc, [album.id]: album }), {}),
        }),
      addAlbum: (album) =>
        set((state) => ({ albums: { ...state.albums, [album.id]: album } })),

      // Notifications
      notifications: [],
      unreadCount: 0,
      setNotifications: (notifications) =>
        set({
          notifications,
          unreadCount: notifications.filter((n) => !n.isRead).length,
        }),
      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        })),
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        })),
      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
          unreadCount: 0,
        })),

      // Banners
      banners: [],
      setBanners: (banners) => set({ banners }),

      // UI State
      isSidebarOpen: false,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),

      // Modal State
      activeModal: null,
      modalData: null,
      openModal: (modalId, data) => set({ activeModal: modalId, modalData: data }),
      closeModal: () => set({ activeModal: null, modalData: null }),

      // Loading states
      isLoading: false,
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'sglapp-storage',
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
      }),
    }
  )
);
