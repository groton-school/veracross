import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'student_logistics.categories:list';

export type CategoryCollection = ResponseData<operations, 'list_student_logistics_requests_categories'>;
export type CategoryExpandedCollection = ResponseDataValuesExpanded<operations, 'list_student_logistics_requests_categories'>;

/** List Student Logistics Requests: Categories */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests_categories'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<CategoryCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests_categories'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CategoryExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests_categories'>): Promise<CategoryCollection|CategoryExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/student_logistics/categories', {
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
        `Error list of Category at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_student_logistics_requests_categories'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as CategoryCollection|CategoryExpandedCollection;
}