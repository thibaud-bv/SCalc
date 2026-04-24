import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user-profile.entity';
import { Repository } from 'typeorm';
import { UserRepositoryPort } from 'src/contexts/users/app/ports/user-repository.ports';
import { PermissionMask } from 'src/core/security/app/permission-mask';
import { UpdateResult } from 'typeorm/browser';

@Injectable()
export class TypeOrmUserRepository implements UserRepositoryPort {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findOne(username: string): Promise<User | null> {
        return this.userRepository.findOneBy({ username })
    }

    async remove(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }

    async register(
        username: string,
        password: string,
        email: string,
        numberPermissions: PermissionMask,
        operatorPermissions: PermissionMask
    ): Promise<User> {
        const user: User = this.userRepository.create(
            {
                username,
                password,
                email,
                numberPermissions: numberPermissions.toString(),
                operatorPermissions: operatorPermissions.toString()
            }
        );
        return this.userRepository.save(user);
    }

    async update(id: number, userPartial: Partial<User>): Promise<UpdateResult> {
        return this.userRepository.update(id, userPartial)
    }
}