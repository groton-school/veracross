import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'development.constituents:read';

export type Constituent =
  | ResponseData<operations, 'read_development_constituents'>
  | ResponseDataValuesExpanded<operations, 'read_development_constituents'>;

/** Read Development: Constituents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_constituents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_development_constituents'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_constituents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_development_constituents'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_development_constituents'>): Promise<Constituent | undefined> {
  const { data: body, error } = await client().GET('/development/constituents/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Constituent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_development_constituents'>(data, value_lists);
}