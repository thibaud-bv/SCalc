import { PermissionMask } from "src/core/security/app/permission-mask";
import { User } from "../../infra/persistence/entities/user-profile.entity";
import { UpdateResult } from "typeorm";

export interface UserRepositoryPort {
    findAll(): Promise<User[]>
    findOne(username: string): Promise<User | null>
    remove(id: number): Promise<void>
    register(
        username: string,
        password: string,
        email: string,
        numberPermissions: PermissionMask,
        operatorPermissions: PermissionMask
    ): Promise<User>
    update(id: number, userPartial: Partial<User>): Promise<UpdateResult>
}