import { JSONObject } from '@battis/typescript-tricks';
import { ResponseBody } from './ResponseBody.js';

export type ResponseData<M, O extends keyof M> =
  ResponseBody<M, O> extends never
    ? never
    : 'data' extends keyof ResponseBody<M, O>
      ? ResponseBody<M, O>['data']
      : never;

export function isData<M, O extends keyof M>(
  value: unknown
): value is
  | NonNullable<ResponseData<M, O> & JSONObject>
  | NonNullable<ResponseData<M, O> & JSONObject>[] {
  return (
    !!value &&
    typeof value === 'object' &&
    (!Array.isArray(value) ||
      value.reduce(
        (verify, elt) => verify && !!elt && typeof elt === 'object',
        true
      ))
  );
}
