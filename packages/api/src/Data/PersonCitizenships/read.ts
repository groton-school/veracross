import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'person_citizenships:read';

export type ReadPersonCitizenship = ResponseData<operations, 'read_person_citizenships'>;

/** Read Person Citizenships */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_citizenships'>): Promise<ReadPersonCitizenship> {
  const {data,error} = await client().GET('/person_citizenships/{id}', {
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
  return data.data;
}