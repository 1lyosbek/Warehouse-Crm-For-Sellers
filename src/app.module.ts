import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { connectionSource } from './database/connection';
import { ManagersModule } from './modules/managers/managers.module';
import { AgentsModule } from './modules/agents/agents.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { IncomingGoodsModule } from './modules/incoming_goods/incoming_goods.module';
import { SoldGoodsModule } from './modules/sold_goods/sold_goods.module';
import { WarehouseWorkersModule } from './modules/warehouse-workers/warehouse-workers.module';
import { BrandsModule } from './modules/brands/brands.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductsModule } from './modules/products/products.module';
import { ClientsModule } from './modules/clients/clients.module';
import { AgentOrdersModule } from './modules/agent-orders/agent-orders.module';

@Module({
  imports: [TypeOrmModule.forRoot(connectionSource), ManagersModule, AgentsModule, PaymentsModule, IncomingGoodsModule, SoldGoodsModule, WarehouseWorkersModule, BrandsModule, CategoriesModule, ProductsModule, ClientsModule, AgentOrdersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
