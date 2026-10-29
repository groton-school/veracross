import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'programs.classes:create';

/** Create Programs: Classes */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_programs_classes'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/programs/classes', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Class',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}