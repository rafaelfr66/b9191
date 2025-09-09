import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class TransacaoEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    valor: number;

    @Column()
    data: Date;

    @Column()
    tipo: string;

    @Column()
    parcelas: number;

    @Column()
    cliente_nome: string;

    


}
