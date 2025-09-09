import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TransacaoModule } from './transacao/transacao.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransacaoEntity } from './transacao/TransacaoEntity';
import { UserModule } from './user/user.module';
import { UserEntity } from './user/UserEntity';

@Module({
  imports: [TransacaoModule, TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '0000',
      database: 'b91',
      entities: [TransacaoEntity, UserEntity],
      synchronize: true,
    }), UserModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
