import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'development.gifts:read';

export type Gift = ResponseData<operations, 'read_development_gifts'>;
export type GiftExpanded = ResponseDataValuesExpanded<operations, 'read_development_gifts'>;

/** Read Development: Gifts */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_gifts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Gift | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_gifts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<GiftExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_gifts'>): Promise<Gift|GiftExpanded|undefined> {
  const { data: body, error } = await client().GET('/development/gifts/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Gift',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_development_gifts'>(data, value_lists);
}