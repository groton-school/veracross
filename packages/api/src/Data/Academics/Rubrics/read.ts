import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.rubrics:read';

export type Rubric = ResponseData<operations, 'read_academics_rubrics'>;

/** Read Academics: Rubrics */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubrics'>): Promise<Rubric> {
  const {data,error} = await client().GET('/academics/rubrics/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Rubric',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}