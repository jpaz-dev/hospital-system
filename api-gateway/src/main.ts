import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envVars } from './config/envs.validator';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(envVars.PORT);
  console.log(`API Gateway running on port ${envVars.PORT}`);
}
bootstrap();
