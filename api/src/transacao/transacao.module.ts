import { Module } from '@nestjs/common';
import { TransacaoController } from './transacao.controller';
import { TransacaoService } from './transacao.service';
import { TransacaoEntity } from './TransacaoEntity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [TransacaoController],
  imports: [TypeOrmModule.forFeature([TransacaoEntity])],
  providers: [TransacaoService]
})
export class TransacaoModule {}
