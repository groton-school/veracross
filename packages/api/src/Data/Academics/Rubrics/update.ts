import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type RubricPatch = RequestData<operations, 'update_academics_rubrics'>;

export const UPDATE_SCOPE = 'academics.rubrics:update';

/** Update Academics: Rubrics */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_academics_rubrics'>): Promise<void> {
  const { error } = await client().PATCH('/academics/rubrics/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Rubric',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}