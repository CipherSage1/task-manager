import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Custom parameter decorator for route handlers.
// It lets controller methods access request.user as @CurrentUser().
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    // Switch to the HTTP layer and read the underlying request object.
    const request = ctx.switchToHttp().getRequest();

    // JwtAuthGuard stored the decoded JWT payload on request.user.
    return request.user;
  },
);
