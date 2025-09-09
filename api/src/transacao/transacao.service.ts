import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TransacaoEntity } from './TransacaoEntity';
import { Repository } from 'typeorm';
import { transacaoDto } from './Transacao.dto';
import { filtroDto } from './filtro.dto';

@Injectable()
export class TransacaoService {
    constructor(
        @InjectRepository(TransacaoEntity)
        private transacaoRepository: Repository <TransacaoEntity>
    ){}

    findAll(): Promise <TransacaoEntity[]>{
        return this.transacaoRepository.find();
    }

    find(data: Date): Promise <TransacaoEntity>{
        return this.transacaoRepository.findOneBy({ data });
    }

    async create(transacao: transacaoDto): Promise <TransacaoEntity>{
        const transation = this.transacaoRepository.create(transacao);
        return await this.transacaoRepository.save(transation);
    }

    async delete(id: number): Promise <void>{
        const transac = await this.transacaoRepository.findOneBy({ id });
        await this.transacaoRepository.remove(transac);
    }
}
