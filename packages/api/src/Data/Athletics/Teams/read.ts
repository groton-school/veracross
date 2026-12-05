import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'athletics.teams:read';

export type Team =
  | ResponseData<operations, 'read_athletics_teams'>
  | ResponseDataValuesExpanded<operations, 'read_athletics_teams'>;

/** Read Athletics: Teams */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_athletics_teams'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_athletics_teams'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'>): Promise<Team | undefined> {
  const { data: body, error } = await client().GET('/athletics/teams/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Team',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_athletics_teams'>(data, value_lists);
}