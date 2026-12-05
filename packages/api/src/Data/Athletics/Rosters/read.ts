import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'athletics.rosters:read';

export type Roster =
  | ResponseData<operations, 'read_athletics_rosters'>
  | ResponseDataValuesExpanded<operations, 'read_athletics_rosters'>;

/** Read Athletics: Rosters */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_rosters'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_athletics_rosters'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_rosters'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_athletics_rosters'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_rosters'>): Promise<Roster | undefined> {
  const { data: body, error } = await client().GET('/athletics/rosters/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Roster',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_athletics_rosters'>(data, value_lists);
}