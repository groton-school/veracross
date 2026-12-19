import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'cover.requests:read';

export type Request = ResponseData<operations, 'read_cover_requests'>;
export type RequestExpanded = ResponseDataValuesExpanded<operations, 'read_cover_requests'>;

/** Read Cover: Requests */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_requests'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Request | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_requests'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RequestExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_requests'>): Promise<Request|RequestExpanded|undefined> {
  const { data: body, error } = await client().GET('/cover/requests/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Request',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_cover_requests'>(data, value_lists);
}