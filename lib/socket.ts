import { io, type Socket } from "socket.io-client";
import { publicEnv } from "./env";

let socket: Socket | null = null;

export function getRealtimeSocket(): Socket {
  if (!socket) {
    socket = io(publicEnv.NEXT_PUBLIC_WS_URL, {
      autoConnect: false,
      transports: ["websocket"],
      withCredentials: true,
    });
  }
  return socket;
}
