import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'

import { ApiModule } from './adapters/api/api.module'
import { MyLogger } from './utils/logger'
import { PrismaExceptionFilter } from './utils/prisma-exception.filter'

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(ApiModule, {
    logger: new MyLogger(),
    bodyParser: true,
    // Used for webhook signature verification
    rawBody: true,
  })
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: [
            "'self'",
            "'unsafe-eval'",
            "'unsafe-inline'",
            '*.jsdelivr.net',
            ...(process.env.ASSETS_CDN_DOMAIN
              ? [process.env.ASSETS_CDN_DOMAIN]
              : []),
          ],
          connectSrc: [
            "'self'",
            "'unsafe-inline'",
            ...(process.env.ASSETS_CDN_DOMAIN
              ? [process.env.ASSETS_CDN_DOMAIN]
              : []),
          ],
          manifestSrc: [
            "'self'",
            ...(process.env.ASSETS_CDN_DOMAIN
              ? [process.env.ASSETS_CDN_DOMAIN]
              : []),
          ],
          workerSrc: ["'self'", 'blob:'],
          imgSrc: [
            `'self'`,
            `data:`,
            '*.githubusercontent.com',
            ...(process.env.ASSETS_CDN_DOMAIN
              ? [process.env.ASSETS_CDN_DOMAIN]
              : []),
          ],
        },
      },
    }),
  )
  app.enableCors({
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: false,
    maxAge: 600,
  })
  app.disable('x-powered-by')
  if (process.env.TRUST_PROXY === 'true') {
    app.enable('trust proxy')
  }
  app.useGlobalPipes(
    new ValidationPipe({ disableErrorMessages: true, transform: true }),
  )
  app.useGlobalFilters(new PrismaExceptionFilter())
  app.enableShutdownHooks()

  await app.listen(process.env.PORT ?? 3000)
}

bootstrap()
