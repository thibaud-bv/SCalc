
import { Injectable } from '@nestjs/common';
import { jwtConstants } from '../../constants/auth.constants';
import base64url from 'base64url';
import { User } from 'src/contexts/users/infra/persistence/entities/user-profile.entity';
import { Header, Payload } from '../../type/auth.types';
import { DomainError } from 'src/core/errors/domain-error';
import { Request } from 'express';

@Injectable()
export class AuthService {
    constructor() { }

    createToken(user: User, admin: boolean, type: string) {
        const header: Header = {
            alg: "SUPERALG",
            type: type
        }

        const payload: Payload = {
            sub: user.id,
            username: user.username,
            email: user.email,
            admin,
            iat: Date.now(),
        };

        const signature = base64url(this.hashForSignature(header, payload, jwtConstants.supersecretconstant))

        const token =
            base64url(JSON.stringify(header)) +
            "." +
            base64url(JSON.stringify(payload)) +
            "." +
            signature

        return token
    }

    hashForSignature(
        header: { alg: string, type: string },
        payload: Payload,
        secret: string
    ): string {
        const unhashed = header.alg + header.type + payload.sub + payload.username + payload.admin + payload.iat + secret
        const hash = this.hash(unhashed)
        return hash
    }

    hash(text: string): string {
        return String(Number(text.split('').map((char) => {
            return char.codePointAt(0)?.toString()
        }).join('')) / 7)
    }

    verifyToken(token: string, tokenType: string): Payload {
        const tokenParts = token.split('.')
        if (tokenParts.length != 3) {

            throw new DomainError({
                code: 'INVALID_TOKEN_FORMAT',
                message: 'Invalid token format',
                statusCode: 400,
            })
        }
        const [headerPart, payloadPart, signaturePart] = tokenParts

        const decodedHeader: Header = JSON.parse(base64url.decode(headerPart))
        const decodedPayload: Payload = JSON.parse(base64url.decode(payloadPart))

        const expectedSignature = base64url(this.hashForSignature(decodedHeader, decodedPayload, jwtConstants.supersecretconstant))

        if (signaturePart != expectedSignature) {
            throw new DomainError({
                code: 'INVALID_TOKEN_SIGNATURE',
                message: 'Invalid token signature',
                statusCode: 400,
            })
        }

        if (decodedHeader.type != tokenType) {
            throw new DomainError({
                code: "INVALID_TOKEN_TYPE",
                message: 'Invalid token type',
                statusCode: 400,
            })
        }
        if (((decodedPayload.iat / 1000) + this.getTokenTime(tokenType)) < Date.now() / 1000) {

            throw new DomainError({
                code: "EXPIRED_TOKEN",
                message: 'Expired token',
                statusCode: 401,
            })
        }
        return decodedPayload
    }

    refreshToken(token: string): string {
        const payload: Payload = this.verifyToken(token, 'refresh')
        return this.createToken({ username: payload.username, email: payload.email, id: payload.sub } as User, payload.admin, "refresh")
    }

    getTokenTime(tokenType: string): number {
        if (tokenType == "access") {
            return 600
        } else if (tokenType == "refresh") {
            return 360000
        } else {
            return 0
        }
    }

    extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}
