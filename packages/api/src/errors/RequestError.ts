import { ClientError, Options } from './ClientError.js';

export class RequestError extends ClientError {
  public constructor(message: string, { component, ...options }: Options) {
    super(message, { component: `request/${component}`, ...options });
  }
}
