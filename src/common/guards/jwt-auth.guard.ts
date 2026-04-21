import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

// Guards run before the controller method.
// This guard checks the Authorization header for a Bearer token,
// verifies it, and attaches the decoded payload to request.user.
@Injectable()
export class JwtAuthGuard implements CanActivate {
  // Nest injects JwtService for token verification and ConfigService for env values.
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  // Nest calls canActivate() before handing the request to the route handler.
  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Switch from Nest's abstract execution context to the raw HTTP request.
    const request = context.switchToHttp().getRequest<Request>();

    // Pull the Bearer token out of the Authorization header.
    const token = this.extractToken(request);

    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      // Verify the token signature and expiration.
      // If verification succeeds, "payload" contains the decoded JWT claims.
      const payload = await this.jwt.verifyAsync(token, {
        secret: this.config.getOrThrow<string>('JWT_SECRET'),
      });

      // Store the decoded payload on the request for downstream decorators/handlers.
      request['user'] = payload;
    } catch {
      // Any signature, expiry, or format problem becomes a 401 response.
      throw new UnauthorizedException();
    }

    // Returning true tells Nest the request may proceed to the controller.
    return true;
  }

  // Read "Authorization: Bearer <token>" and return only the token value.
  private extractToken(request: Request): string | null {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : null;
  }
}
