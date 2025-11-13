import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
   // ✅ Enable CORS for frontend
   app.enableCors({
    origin: "http://localhost:3000",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  });
  const port = process.env.PORT;
  await app.listen(port as string);
  console.log(`Server start running at ${port}`);
}
bootstrap();
