import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.rubrics:list';

export type RubricCollection = ResponseData<operations, 'list_academics_rubrics'>;
export type RubricExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_rubrics'>;

/** List Academics: Rubrics */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubrics'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubrics'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_rubrics'>): Promise<RubricCollection|RubricExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/rubrics', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of Rubric at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_rubrics'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as RubricCollection|RubricExpandedCollection;
}