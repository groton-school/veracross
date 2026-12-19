import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.seasons:read';

export type Season = ResponseData<operations, 'read_exams_seasons'>;
export type SeasonExpanded = ResponseDataValuesExpanded<operations, 'read_exams_seasons'>;

/** Read Exams: Seasons */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_seasons'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Season | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_seasons'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<SeasonExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_seasons'>): Promise<Season|SeasonExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/seasons/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Season',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_seasons'>(data, value_lists);
}