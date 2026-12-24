import { Global, Module } from '@nestjs/common';
import { StoreService } from './store.service';

/** Global so every feature module shares ONE in-memory store instance. */
@Global()
@Module({ providers: [StoreService], exports: [StoreService] })
export class StoreModule {}
