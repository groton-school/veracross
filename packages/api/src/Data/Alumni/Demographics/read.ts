import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'alumni.demographics:read';

export type Demographic = ResponseData<operations, 'read_alumni_demographics'>;
export type DemographicExpanded = ResponseDataValuesExpanded<operations, 'read_alumni_demographics'>;

/** Read Alumni: Demographics */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_alumni_demographics'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Demographic | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_alumni_demographics'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DemographicExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_alumni_demographics'>): Promise<Demographic|DemographicExpanded|undefined> {
  const { data: body, error } = await client().GET('/alumni/demographics/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Demographic',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_alumni_demographics'>(data, value_lists);
}