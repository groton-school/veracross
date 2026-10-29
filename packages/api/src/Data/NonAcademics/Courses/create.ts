import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'non-academics.courses:create';

/** Create Non-Academics: Courses */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_non_academics_courses'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/non-academics/courses', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Course',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}