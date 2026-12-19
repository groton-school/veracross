import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type SeasonPatch = RequestData<operations, 'update_exams_seasons'>;

export const UPDATE_SCOPE = 'exams.seasons:update';

/** Update Exams: Seasons */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_seasons'>): Promise<void> {
  const { error } = await client().PATCH('/exams/seasons/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Season',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}