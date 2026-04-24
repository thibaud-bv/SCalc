import { range } from "rxjs";

export type PermissionMask = bigint;

export const PERMISSIONS_NONE: PermissionMask = 0n;

export const NUMBER_PERMISSIONS = {
    USE_0: 1n << 0n,
    USE_1: 1n << 1n, // 1 can be used by default
    USE_2: 1n << 2n,
    USE_3: 1n << 3n,
    USE_4: 1n << 4n,
    USE_5: 1n << 5n,
    USE_6: 1n << 6n,
    USE_7: 1n << 7n,
    USE_8: 1n << 8n,
    USE_9: 1n << 9n,
} as const;

export const NUMBER_PERMISSIONS_TABLE = [
    NUMBER_PERMISSIONS.USE_0,
    NUMBER_PERMISSIONS.USE_1,
    NUMBER_PERMISSIONS.USE_2,
    NUMBER_PERMISSIONS.USE_3,
    NUMBER_PERMISSIONS.USE_4,
    NUMBER_PERMISSIONS.USE_5,
    NUMBER_PERMISSIONS.USE_6,
    NUMBER_PERMISSIONS.USE_7,
    NUMBER_PERMISSIONS.USE_8,
    NUMBER_PERMISSIONS.USE_9,
]

export const OPERATOR_PERMISSIONS = {
    ADD: 1n << 0n,
    SUB: 1n << 1n,
    MULT: 1n << 2n,
    DIV: 1n << 3n,
} as const;

export type NumberPermissionKey = keyof typeof NUMBER_PERMISSIONS;
export type operatorPermissionKey = keyof typeof OPERATOR_PERMISSIONS;
