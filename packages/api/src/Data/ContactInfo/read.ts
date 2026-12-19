import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'contact_info:read';

export type ReadContactInfo = ResponseData<operations, 'read_contact_info'>;
export type ReadContactInfoExpanded = ResponseDataValuesExpanded<operations, 'read_contact_info'>;

/** Read Contact Info */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadContactInfo | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadContactInfoExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_contact_info'>): Promise<ReadContactInfo|ReadContactInfoExpanded|undefined> {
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