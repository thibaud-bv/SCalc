import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Socket, Server } from "socket.io";
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from "src/contexts/auth/guards/auth.guard";


@WebSocketGateway(3002, {})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  @UseGuards(AuthGuard)
  @SubscribeMessage('newMessage')
  handleNewMessage(
    client: Socket, message: string
  ): string {
    client.emit("reply", "Replying some stuff")
    client.broadcast.emit("broadcast", "" + client.id + ": " + message)
    return message;
  }

  handleConnection(client: Socket) {
    client.broadcast.emit("broadcast", "New user connected: " + client.id)
  }

  handleDisconnect(client: Socket) {
    client.broadcast.emit("broadcast", "User disconnected: " + client.id)
  }
}