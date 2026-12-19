import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_citizenships:read';

export type ReadPersonCitizenship = ResponseData<operations, 'read_person_citizenships'>;
export type ReadPersonCitizenshipExpanded = ResponseDataValuesExpanded<operations, 'read_person_citizenships'>;

/** Read Person Citizenships */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_citizenships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonCitizenship | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_citizenships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonCitizenshipExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_citizenships'>): Promise<ReadPersonCitizenship|ReadPersonCitizenshipExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_citizenships/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonCitizenship',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_citizenships'>(data, value_lists);
}