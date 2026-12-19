import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'students:list';

export type ListStudentCollection = ResponseData<operations, 'list_students'>;
export type ListStudentExpandedCollection = ResponseDataValuesExpanded<operations, 'list_students'>;

/** List Students */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_students'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListStudentCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_students'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListStudentExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_students'>): Promise<ListStudentCollection|ListStudentExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/students', {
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
        `Error list of ListStudent at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_students'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListStudentCollection|ListStudentExpandedCollection;
}