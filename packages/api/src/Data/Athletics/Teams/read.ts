import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'athletics.teams:read';

export type Team = ResponseData<operations, 'read_athletics_teams'>;
export type TeamExpanded = ResponseDataValuesExpanded<operations, 'read_athletics_teams'>;

/** Read Athletics: Teams */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Team | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TeamExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_athletics_teams'>): Promise<Team|TeamExpanded|undefined> {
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