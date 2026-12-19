import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'cover.requests.affected_classes:list';

export type RequestAffectedClassCollection = ResponseData<operations, 'list_cover_request_affected_classes'>;
export type RequestAffectedClassExpandedCollection = ResponseDataValuesExpanded<operations, 'list_cover_request_affected_classes'>;

/** List Cover: Request Affected Classes */
export async function list({ 
  request_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_cover_request_affected_classes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RequestAffectedClassCollection>;
export async function list({ 
  request_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_cover_request_affected_classes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RequestAffectedClassExpandedCollection>;
export async function list({ 
  request_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_cover_request_affected_classes'>): Promise<RequestAffectedClassCollection|RequestAffectedClassExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/cover/requests/{request_id}/affected_classes', {
      params: {
        path : { request_id,  },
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
        `Error list of RequestAffectedClass at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_cover_request_affected_classes'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as RequestAffectedClassCollection|RequestAffectedClassExpandedCollection;
}