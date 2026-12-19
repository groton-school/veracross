import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'student_logistics_requests:list';

export type ListStudentLogisticsRequestCollection = ResponseData<operations, 'list_student_logistics_requests'>;
export type ListStudentLogisticsRequestExpandedCollection = ResponseDataValuesExpanded<operations, 'list_student_logistics_requests'>;

/** List Student Logistics Requests */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListStudentLogisticsRequestCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListStudentLogisticsRequestExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_student_logistics_requests'>): Promise<ListStudentLogisticsRequestCollection|ListStudentLogisticsRequestExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/student_logistics_requests', {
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
        `Error list of ListStudentLogisticsRequest at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_student_logistics_requests'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListStudentLogisticsRequestCollection|ListStudentLogisticsRequestExpandedCollection;
}