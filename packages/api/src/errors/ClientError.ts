export interface Options extends ErrorOptions {
  component: string;
}

export class ClientError extends Error {
  public constructor(
    message: string,
    { component = 'client', ...options }: Options = { component: 'client' }
  ) {
    super(`[@groton/veracross-api:${component}] ${message}`, options);
  }
}
