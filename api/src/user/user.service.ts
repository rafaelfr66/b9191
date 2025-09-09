import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './UserEntity';
import { Repository } from 'typeorm';
import { userDto } from './User.dto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(UserEntity)
        private userRepository: Repository <UserEntity>
    ){}

    findAll(): Promise <UserEntity[]>{
        return this.userRepository.find();
    }

    async create(user: userDto): Promise <UserEntity>{
        const usuario = this.userRepository.create(user);
        return await this.userRepository.save(usuario);
    }

    async delete(id: number): Promise <void>{
        const usuario = await this.userRepository.findOneBy({ id });
        await this.userRepository.remove(usuario);
    }


}
