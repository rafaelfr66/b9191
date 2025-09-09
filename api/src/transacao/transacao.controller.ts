import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { TransacaoService } from './transacao.service';
import { transacaoDto } from './Transacao.dto';


@Controller('transacao')
export class TransacaoController {

    constructor(private readonly transacaoService: TransacaoService){}

    @Get()
    findAll(){
        return this.transacaoService.findAll();
    }

    @Post()
    create(@Body() transacao: transacaoDto){
        return this.transacaoService.create(transacao);
    }

    @Delete(':id')
    async delete(@Param('id') id: number){
        return this.transacaoService.delete(id);
    }

    @Get(':date')
    find(@Param('date') data: Date){
        return this.transacaoService.find(data)
    }

}
