import { ArrayElement, JSONObject } from '@battis/typescript-tricks';

export type ResponseBody<M, O extends keyof M> = 'responses' extends keyof M[O]
  ? 200 extends keyof M[O]['responses']
    ? 'content' extends keyof M[O]['responses'][200]
      ? 'application/json' extends keyof M[O]['responses'][200]['content']
        ? M[O]['responses'][200]['content']['application/json']
        : never
      : never
    : never
  : never;

export type ResponseData<M, O extends keyof M> =
  ResponseBody<M, O> extends never
    ? never
    : 'data' extends keyof ResponseBody<M, O>
      ? ResponseBody<M, O>['data']
      : never;

export type ResponseValueLists<M, O extends keyof M> =
  ResponseBody<M, O> extends never
    ? never
    : 'value_lists' extends keyof ResponseBody<M, O>
      ? ResponseBody<M, O>['value_lists']
      : never;

interface ValueListItem extends JSONObject {
  id: string;
  description: string;
  sort_key: number;
}
interface ValueListCategory {
  id: number;
  description: string;
  sort_key: number;
}
type ValueList = {
  fields: string[];
  items: ValueListItem[];
  categories: ValueListCategory[];
};
type ValueListFields<M, O extends keyof M> =
  ResponseValueLists<M, O> extends ValueList[]
    ? ArrayElement<ArrayElement<ResponseValueLists<M, O>>['fields']>
    : never;
type ValueListItems<M, O extends keyof M> =
  ResponseValueLists<M, O> extends ValueList[]
    ? ArrayElement<ResponseValueLists<M, O>>['items']
    : never;

export type ResponseDataValuesExpanded<M, O extends keyof M> =
  ResponseValueLists<M, O> extends never
    ? never
    : ResponseValueLists<M, O> extends ValueList[]
      ? ResponseData<M, O> extends never
        ? never
        : ResponseData<M, O> extends object
          ? Omit<ResponseData<M, O>, ValueListFields<M, O>> & {
              [key in ValueListFields<M, O>]: ValueListItems<M, O>;
            }
          : ResponseData<M, O> extends object[]
            ? (Omit<ArrayElement<ResponseData<M, O>>, ValueListFields<M, O>> & {
                [key in ValueListFields<M, O>]: ValueListItems<M, O>;
              })[]
            : never
      : never;

export function isBody<M, O extends keyof M>(
  value: unknown
): value is NonNullable<ResponseBody<M, O> & JSONObject> {
  return !!value && typeof value === 'object' && 'data' in value;
}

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

export function isValueLists<M, O extends keyof M>(
  value: unknown
): value is NonNullable<ResponseValueLists<M, O> & ValueList[]> {
  return (
    !!value &&
    Array.isArray(value) &&
    value.reduce(
      (verify, elt) =>
        verify &&
        !!elt &&
        typeof elt === 'object' &&
        'fields' in elt &&
        'items' in elt,
      true
    )
  );
}

export function expandValues<M, O extends keyof M>(
  data?: unknown,
  value_lists?: unknown
): ResponseData<M, O> | ResponseDataValuesExpanded<M, O> {
  if (
    data &&
    value_lists &&
    isData<M, O>(data) &&
    isValueLists<M, O>(value_lists)
  ) {
    const expand = (
      elt: NonNullable<ResponseData<M, O>> & JSONObject
    ): ResponseDataValuesExpanded<M, O> extends JSONObject[]
      ? ArrayElement<ResponseDataValuesExpanded<M, O>>
      : ResponseDataValuesExpanded<M, O> => {
      const result: JSONObject = {};
      for (const { fields, items } of value_lists) {
        for (const field of fields) {
          const [item] = items.filter((i) => i.id === `${elt[field]}`);
          result[field] = item;
        }
      }
      for (const key in elt) {
        if (!(key in result)) {
          result[key] = elt[key];
        }
      }
      return result as ResponseDataValuesExpanded<M, O> extends JSONObject[]
        ? ArrayElement<ResponseDataValuesExpanded<M, O>>
        : ResponseDataValuesExpanded<M, O>;
    };

    if (Array.isArray(data)) {
      return data.map(expand) as unknown as ResponseDataValuesExpanded<M, O>;
    } else {
      return expand(data) as ResponseDataValuesExpanded<M, O>;
    }
  }
  return data as ResponseData<M, O>;
}
