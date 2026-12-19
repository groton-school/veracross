import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'exams.seasons:create';

/** Create Exams: Seasons */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_exams_seasons'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/exams/seasons', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Season',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}