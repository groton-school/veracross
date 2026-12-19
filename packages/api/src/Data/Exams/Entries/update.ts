import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type EntryPatch = RequestData<operations, 'update_exams_entries'>;

export const UPDATE_SCOPE = 'exams.entries:update';

/** Update Exams: Entries */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_entries'>): Promise<void> {
  const { error } = await client().PATCH('/exams/entries/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Entry',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}