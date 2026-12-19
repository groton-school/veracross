import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_visas:read';

export type ReadPersonVisa = ResponseData<operations, 'read_person_visas'>;
export type ReadPersonVisaExpanded = ResponseDataValuesExpanded<operations, 'read_person_visas'>;

/** Read Person Visas */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_visas'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonVisa | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_visas'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonVisaExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_visas'>): Promise<ReadPersonVisa|ReadPersonVisaExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_visas/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonVisa',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_visas'>(data, value_lists);
}