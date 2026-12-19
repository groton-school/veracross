import { JSONObject } from '@battis/typescript-tricks';

export type ResponseBody<M, O extends keyof M> = 'responses' extends keyof M[O]
  ? 200 extends keyof M[O]['responses']
    ? 'content' extends keyof M[O]['responses'][200]
      ? 'application/json' extends keyof M[O]['responses'][200]['content']
        ? M[O]['responses'][200]['content']['application/json']
        : never
      : never
    : never
  : never;

export function isBody<M, O extends keyof M>(
  value: unknown
): value is NonNullable<ResponseBody<M, O> & JSONObject> {
  return !!value && typeof value === 'object' && 'data' in value;
}
