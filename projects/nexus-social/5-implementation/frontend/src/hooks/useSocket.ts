'use client';
import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:4000';

let chatSocket: Socket | null = null;
let notifSocket: Socket | null = null;

export function useChatSocket() {
  const { accessToken } = useAuthStore();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    chatSocket = io(`${WS_URL}/chat`, { auth: { token: accessToken }, transports: ['websocket'] });
    socketRef.current = chatSocket;
    return () => { chatSocket?.disconnect(); };
  }, [accessToken]);

  return socketRef.current;
}

export function useNotifSocket(onNotification: (notif: any) => void) {
  const { accessToken } = useAuthStore();

  useEffect(() => {
    if (!accessToken) return;
    notifSocket = io(`${WS_URL}/notifications`, { auth: { token: accessToken }, transports: ['websocket'] });
    notifSocket.on('notification', onNotification);
    notifSocket.on('friend_request', onNotification);
    notifSocket.on('post_reaction', onNotification);
    notifSocket.on('new_comment', onNotification);
    return () => { notifSocket?.disconnect(); };
  }, [accessToken, onNotification]);
}

export { chatSocket, notifSocket };
