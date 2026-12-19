import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'exams.awarding_bodies:create';

/** Create Exams: Awarding Bodies */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_exams_awarding_bodies'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/exams/awarding_bodies', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating AwardingBody',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}