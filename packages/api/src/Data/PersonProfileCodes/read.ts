import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'person_profile_codes:read';

export type ReadPersonProfileCode = ResponseData<operations, 'read_person_profile_codes'>;

/** Read Person Profile Codes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'>): Promise<ReadPersonProfileCode> {
  const {data,error} = await client().GET('/person_profile_codes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonProfileCode',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}