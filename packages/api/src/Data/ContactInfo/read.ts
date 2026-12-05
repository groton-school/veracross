import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'contact_info:read';

export type ReadContactInfo =
  | ResponseData<operations, 'read_contact_info'>
  | ResponseDataValuesExpanded<operations, 'read_contact_info'>;

/** Read Contact Info */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_contact_info'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_contact_info'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'>): Promise<ReadContactInfo | undefined> {
  const { data: body, error } = await client().GET('/contact_info/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadContactInfo',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_contact_info'>(data, value_lists);
}