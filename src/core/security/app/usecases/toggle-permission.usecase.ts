import { Injectable } from "@nestjs/common";
import { togglePermissions } from "../permissions";
import { NUMBER_PERMISSIONS_TABLE, PermissionMask, PERMISSIONS_NONE } from "../permission-mask";

@Injectable()
export class TogglePermissionsUsecase {
    constructor(
    ) { }
    async execute(numbersToToggle: string, permissionsToUpdate: PermissionMask): Promise<PermissionMask> {
        var newPermissions: PermissionMask = permissionsToUpdate
        numbersToToggle.split('').forEach((nb: string) => {
            newPermissions = togglePermissions(newPermissions, NUMBER_PERMISSIONS_TABLE[Number(nb)] || PERMISSIONS_NONE)
        })
        return newPermissions
    }
}