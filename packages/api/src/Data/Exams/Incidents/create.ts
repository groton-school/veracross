import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'exams.incidents:create';

/** Create Exams: Incidents */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_exams_incidents'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/exams/incidents', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Incident',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}