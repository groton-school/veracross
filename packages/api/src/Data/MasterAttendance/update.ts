import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateMasterAttendancePatch = RequestData<operations, 'update_master_attendance'>;

export const UPDATE_SCOPE = 'master_attendance:update';

/** Update Master Attendance */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_master_attendance'>): Promise<void> {
  const { error } = await client().PATCH('/master_attendance/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateMasterAttendance',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}