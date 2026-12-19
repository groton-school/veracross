import { ArrayElement, JSONObject } from '@battis/typescript-tricks';
import { ResponseBody } from './ResponseBody.js';
import { isData, ResponseData } from './ResponseData.js';

export type ResponseValueLists<M, O extends keyof M> =
  ResponseBody<M, O> extends never
    ? never
    : 'value_lists' extends keyof ResponseBody<M, O>
      ? ResponseBody<M, O>['value_lists']
      : never;
type ValueListFields<M, O extends keyof M> =
  ResponseValueLists<M, O> extends never
    ? never
    : NonNullable<ResponseValueLists<M, O>> extends unknown[]
      ? 'fields' extends keyof ArrayElement<
          NonNullable<ResponseValueLists<M, O>>
        >
        ? ArrayElement<
            NonNullable<ResponseValueLists<M, O>>
          >['fields'] extends unknown[]
          ? ArrayElement<
              ArrayElement<NonNullable<ResponseValueLists<M, O>>>['fields']
            >
          : never
        : never
      : never;
type ValueListItems<M, O extends keyof M> =
  ResponseValueLists<M, O> extends never
    ? never
    : NonNullable<ResponseValueLists<M, O>> extends unknown[]
      ? 'items' extends keyof ArrayElement<
          NonNullable<ResponseValueLists<M, O>>
        >
        ? ArrayElement<
            NonNullable<ResponseValueLists<M, O>>
          >['items'] extends unknown[]
          ? ArrayElement<
              ArrayElement<NonNullable<ResponseValueLists<M, O>>>['items']
            >
          : never
        : never
      : never;

export type ResponseDataValuesExpanded<M, O extends keyof M> =
  ValueListFields<M, O> extends string
    ? ValueListItems<M, O> extends never
      ? never
      : ResponseData<M, O> extends never
        ? never
        : ResponseData<M, O> extends JSONObject
          ? Omit<ResponseData<M, O>, ValueListFields<M, O>> & {
              [key in ValueListFields<M, O>]: ValueListItems<M, O>;
            }
          : ResponseData<M, O> extends object[]
            ? (Omit<ArrayElement<ResponseData<M, O>>, ValueListFields<M, O>> & {
                [key in ValueListFields<M, O>]: ValueListItems<M, O>;
              })[]
            : never
    : never;

export function isValueLists<M, O extends keyof M>(
  value: unknown
): value is NonNullable<
  ResponseValueLists<M, O> &
    {
      fields: string[];
      items: { id: number | string }[];
    }[]
> {
  return (
    !!value &&
    Array.isArray(value) &&
    value.reduce(
      (verify, elt) =>
        verify &&
        !!elt &&
        typeof elt === 'object' &&
        'fields' in elt &&
        'items' in elt &&
        Array.isArray(elt.fields) &&
        Array.isArray(elt.items),
      true
    )
  );
}

export const withExpandedValues = {
  header: { 'X-API-Value-Lists': 'include' }
};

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
          const [item] = items.filter((i) => i.id === elt[field]);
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
