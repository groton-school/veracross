import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'extended_care.courses:create';

/** Create Extended Care: Courses */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_extended_care_courses'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/extended_care/courses', {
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