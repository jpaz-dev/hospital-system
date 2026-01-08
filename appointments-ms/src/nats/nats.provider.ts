import { ClientProxyFactory, Transport } from '@nestjs/microservices';

export const NATS_CLIENT = 'NATS_CLIENT';

export const NatsProvider = {
  provide: NATS_CLIENT,
  useFactory: () => {
    return ClientProxyFactory.create({
      transport: Transport.NATS,
      options: {
        servers: [process.env.NATS_SERVER || 'nats://localhost:4222'],
      },
    });
  },
};
