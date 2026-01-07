import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';

@Module({
  imports: [MongooseModule.forRoot("mongodb+srv://mustafoilkhamov24_db_user:V4b2emrUxCRVHmKW@cluster0.1yzgum6.mongodb.net/?appName=Cluster0"), ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
